const { body, validationResult } = require('express-validator');
const { errorResponse } = require('../../utils/response');

exports.validateCodeExecution = [
  body('language')
    .isIn(['python', 'java', 'javascript', 'cpp'])
    .withMessage('Invalid language'),
  body('code')
    .notEmpty()
    .withMessage('Code is required')
    .isLength({ max: 10000 })
    .withMessage('Code too long (max 10000 characters)'),
  body('input')
    .optional()
    .isLength({ max: 1000 })
    .withMessage('Input too long (max 1000 characters)'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return errorResponse(res, 'Validation error', 400, errors.array());
    }
    next();
  }
];
