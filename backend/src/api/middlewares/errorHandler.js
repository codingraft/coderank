const logger = require('../../utils/logger');

const errorHandler = (err, req, res, next) => {
  logger.error(err.stack);

  const error = {
    message: err.message || 'Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  };

  res.status(err.statusCode || 500).json({
    success: false,
    error
  });
};

module.exports = errorHandler;
