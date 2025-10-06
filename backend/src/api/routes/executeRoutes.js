const express = require('express');
const router = express.Router();
const executeController = require('../controllers/executeController');
const { protect } = require('../middlewares/authMiddleware');
const { executionLimiter } = require('../middlewares/rateLimiter');
const { validateCodeExecution } = require('../validators/codeValidator');

router.post('/', protect, executionLimiter, validateCodeExecution, executeController.executeCode);
router.get('/history', protect, executeController.getExecutionHistory);
router.get('/:id', protect, executeController.getExecutionById); 

module.exports = router;
