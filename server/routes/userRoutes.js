const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

// Get user profile (protected)
router.get('/profile', authMiddleware, userController.getProfile);

// Update user profile (protected)
router.put('/profile', authMiddleware, userController.updateProfile);

// Get all users (Admin only)
router.get('/all', authMiddleware, userController.getAllUsers);

module.exports = router;
