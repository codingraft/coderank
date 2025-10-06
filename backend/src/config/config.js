
module.exports = {
  jwt: {
    secret: process.env.JWT_SECRET,
    expire: process.env.JWT_EXPIRE || '7d'
  },
  execution: {
    maxTime: parseInt(process.env.MAX_EXECUTION_TIME) || 10000,
    maxMemory: process.env.MAX_MEMORY || '128m',
    maxCpu: '0.5'
  },
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW) * 60 * 1000 || 900000,
    max: parseInt(process.env.RATE_LIMIT_MAX) || 10
  }
};
