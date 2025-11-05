const express = require('express');
const { signup, login, getProfile } = require('../controllers/authController');
const { validateSignup, validateLogin } = require('../utils/validation');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.post('/signup', validateSignup, signup);
router.post('/login', validateLogin, login);
router.get('/profile', authenticate, getProfile);

module.exports = router;