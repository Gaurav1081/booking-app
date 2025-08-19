const express = require('express');
const { loginUser, refreshToken } = require('../controllers/authController');

const router = express.Router();

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login', loginUser);

// @route   POST /api/auth/refresh
// @desc    Refresh access token (optional for future use)
// @access  Public
router.post('/refresh', refreshToken);

module.exports = router;