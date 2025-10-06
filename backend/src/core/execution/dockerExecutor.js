const Docker = require('dockerode');
const docker = new Docker();
const config = require('../../config/config');
const languageConfig = require('./languageConfig');
const logger = require('../../utils/logger');

class DockerExecutor {
  async execute(language, code, input = '') {
    const startTime = Date.now();
    
    try {
      // Get language configuration
      const langConfig = languageConfig[language];
      if (!langConfig) {
        throw new Error(`Unsupported language: ${language}`);
      }

      // Verify image exists, if not pull it
      try {
        await docker.getImage(langConfig.image).inspect();
        logger.info(`Image ${langConfig.image} found`);
      } catch (imageError) {
        logger.info(`Image ${langConfig.image} not found, pulling...`);
        await new Promise((resolve, reject) => {
          docker.pull(langConfig.image, (err, stream) => {
            if (err) return reject(err);
            docker.modem.followProgress(stream, (err, output) => {
              if (err) return reject(err);
              resolve(output);
            });
          });
        });
        logger.info(`Image ${langConfig.image} pulled successfully`);
      }

      // Create container
      const container = await docker.createContainer({
        Image: langConfig.image,
        Cmd: langConfig.getCmd(code, input),
        HostConfig: {
          Memory: this.parseMemory(config.execution.maxMemory),
          NanoCpus: this.parseCpu(config.execution.maxCpu),
          NetworkMode: 'none', // No network access for security
          AutoRemove: true
        },
        AttachStdout: true,
        AttachStderr: true,
        Tty: false
      });

      // Start container
      await container.start();

      // Set timeout
      const timeout = setTimeout(async () => {
        try {
          await container.kill();
          logger.warn('Container killed due to timeout');
        } catch (err) {
          logger.error(`Error killing container: ${err.message}`);
        }
      }, config.execution.maxTime);

      // Wait for container to finish
      const output = await this.getContainerOutput(container);
      clearTimeout(timeout);

      const executionTime = Date.now() - startTime;

      // Get container stats
      const stats = await this.getContainerStats(container);

      return {
        output: output.stdout,
        error: output.stderr,
        executionTime,
        memoryUsed: stats.memory,
        status: output.stderr ? 'error' : 'success'
      };
    } catch (error) {
      logger.error(`Docker execution error: ${error.message}`);
      
      if (Date.now() - startTime >= config.execution.maxTime) {
        return {
          output: '',
          error: 'Execution timeout exceeded',
          executionTime: Date.now() - startTime,
          memoryUsed: 'N/A',
          status: 'timeout'
        };
      }

      return {
        output: '',
        error: error.message,
        executionTime: Date.now() - startTime,
        memoryUsed: 'N/A',
        status: 'error'
      };
    }
  }

  async getContainerOutput(container) {
    return new Promise((resolve, reject) => {
      let stdout = '';
      let stderr = '';

      container.attach({ stream: true, stdout: true, stderr: true }, (err, stream) => {
        if (err) return reject(err);

        container.modem.demuxStream(stream, 
          { write: (chunk) => { stdout += chunk.toString(); } },
          { write: (chunk) => { stderr += chunk.toString(); } }
        );

        container.wait((err, data) => {
          if (err) return reject(err);
          resolve({ stdout, stderr });
        });
      });
    });
  }

  async getContainerStats(container) {
    try {
      const stats = await container.stats({ stream: false });
      const memoryUsage = (stats.memory_stats.usage / 1024 / 1024).toFixed(2);
      return { memory: `${memoryUsage} MB` };
    } catch (error) {
      return { memory: 'N/A' };
    }
  }

  parseMemory(memory) {
    const unit = memory.slice(-1);
    const value = parseInt(memory.slice(0, -1));
    return unit === 'm' ? value * 1024 * 1024 : value;
  }

  parseCpu(cpu) {
    return parseFloat(cpu) * 1e9;
  }
}

module.exports = new DockerExecutor();
