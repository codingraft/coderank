const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware');
const { generalLimiter } = require('../middlewares/rateLimiter');

router.post('/register', generalLimiter, authController.register);
router.post('/login', generalLimiter, authController.login);
router.get('/me', protect, authController.getMe);
router.post('/logout', protect, authController.logout);

module.exports = router;
