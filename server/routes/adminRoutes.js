const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// All admin routes require authentication and admin role
router.use(authMiddleware);
router.use(adminMiddleware);

// User management
router.get('/users/pending', adminController.getPendingUsers);
router.get('/users', adminController.getAllUsers);
router.put('/users/:userId/approve', adminController.approveUser);
router.delete('/users/:userId/reject', adminController.rejectUser);

// Match management
router.get('/matches', adminController.getAllMatches);

// Activity management
router.get('/activities', adminController.getAllActivities);

// Project management
router.get('/projects', adminController.getAllProjects);

// Issue management
router.get('/issues', adminController.getAllIssues);

// Dashboard statistics
router.get('/stats', adminController.getDashboardStats);

module.exports = router;
