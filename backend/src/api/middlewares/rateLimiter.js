const rateLimit = require('express-rate-limit');
const config = require('../../config/config');

// General rate limiter
exports.generalLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max * 5,
  message: 'Too many requests from this IP, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

// Execution rate limiter (stricter)
exports.executionLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  message: 'Too many code execution requests, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});
