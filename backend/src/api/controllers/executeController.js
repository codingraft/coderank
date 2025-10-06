const Execution = require('../../models/Execution');
const dockerExecutor = require('../../core/execution/dockerExecutor');
const { successResponse, errorResponse } = require('../../utils/response');
const logger = require('../../utils/logger');

// Execute code
exports.executeCode = async (req, res, next) => {
  try {
    const { language, code, input } = req.body;
    const userId = req.user.id;

    logger.info(`Code execution request: ${language} by user ${userId}`);

    // Execute code in Docker container
    const result = await dockerExecutor.execute(language, code, input);

    // Save execution to database
    const execution = await Execution.create({
      user: userId,
      language,
      code,
      input: input || '',
      output: result.output,
      error: result.error,
      executionTime: result.executionTime,
      memoryUsed: result.memoryUsed,
      status: result.status
    });

    successResponse(res, {
      executionId: execution._id,
      output: result.output,
      error: result.error,
      executionTime: result.executionTime,
      memoryUsed: result.memoryUsed,
      status: result.status
    }, 'Code executed successfully');
  } catch (error) {
    logger.error(`Execution error: ${error.message}`);
    next(error);
  }
};

// Get execution history
exports.getExecutionHistory = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { page = 1, limit = 10 } = req.query;

    const executions = await Execution.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-code');

    const count = await Execution.countDocuments({ user: userId });

    successResponse(res, {
      executions,
      totalPages: Math.ceil(count / limit),
      currentPage: page
    }, 'Execution history retrieved');
  } catch (error) {
    next(error);
  }
};

// Get execution by ID
exports.getExecutionById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const execution = await Execution.findOne({
      _id: id,
      user: req.user.id
    });

    if (!execution) {
      return errorResponse(res, 'Execution not found', 404);
    }

    successResponse(res, { execution }, 'Execution retrieved');
  } catch (error) {
    next(error);
  }
};
