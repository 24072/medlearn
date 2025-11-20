const express = require('express');
const { signup, login, googleLogin, verifyToken } = require('../controllers/authController');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.post('/signup', signup);
router.post('/login', login);
router.post('/google-login', googleLogin);

// Protected routes
router.get('/verify', auth, verifyToken);

module.exports = router;
