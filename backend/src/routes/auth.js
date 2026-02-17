/**
 * Authentication Routes
 */

const express = require('express');
const router = express.Router();
const { handleLogin, handleRegister, getCurrentUser } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/login', handleLogin);
router.post('/register', handleRegister);
router.get('/me', protect, getCurrentUser);

module.exports = router;
