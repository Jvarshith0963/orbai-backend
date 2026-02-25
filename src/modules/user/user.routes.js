const express = require('express');
const router = express.Router();

const protect = require('../../middleware/auth.middleware');

// Import user-related controllers
const {
  getMe,
  updateMe,
  getAllUsers,
  deleteUser,
} = require('./user.controller');

// Test protected route
router.get('/profile', protect, async (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Protected route accessed',
    user: req.user,
  });
});

// Logged-in user routes
router.get('/me', protect, getMe);
router.put('/me', protect, updateMe);

// Admin-level routes (for now just protected)
router.get('/', protect, getAllUsers);
router.delete('/:id', protect, deleteUser);

module.exports = router;
