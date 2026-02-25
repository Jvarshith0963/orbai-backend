const express = require('express');
const router = express.Router();

const {
  loginUser,
  refreshAccessToken,
  logoutUser,
} = require('./auth.controller');

const { registerUser } = require('../user/user.controller');
const {
  loginValidation,
  registerValidation,
} = require('../user/user.validation');

// Login
router.post('/login', loginValidation, loginUser);

// Register
router.post('/register', registerValidation, registerUser);

// Refresh token
router.post('/refresh', refreshAccessToken);

// Logout (STEP 4 ✅)
router.post('/logout', logoutUser);

module.exports = router;
