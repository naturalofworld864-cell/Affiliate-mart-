const express = require('express');
const router = express.Router();
const validate = require('../middleware/validate');
const { authenticate } = require('../middleware/auth');
const {
  register,
  registerValidation,
  login,
  loginValidation,
  getMe,
  updateProfile,
} = require('../controllers/authController');

router.post('/register', registerValidation, validate, register);
router.post('/login', loginValidation, validate, login);
router.get('/me', authenticate, getMe);
router.put('/profile', authenticate, updateProfile);

module.exports = router;
