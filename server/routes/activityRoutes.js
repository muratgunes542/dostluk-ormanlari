const express = require('express');
const router = express.Router();
const activityController = require('../controllers/activityController');
const authMiddleware = require('../middleware/authMiddleware');

// Get all activities
router.get('/', activityController.getActivities);

// Join activity (protected)
router.post('/:id/join', authMiddleware, activityController.joinActivity);

// Get activity by ID
router.get('/:id', activityController.getActivityById);

// Create activity (protected)
router.post('/', authMiddleware, activityController.createActivity);

// Update activity (protected)
router.put('/:id', authMiddleware, activityController.updateActivity);

// Delete activity (protected)
router.delete('/:id', authMiddleware, activityController.deleteActivity);

module.exports = router;
