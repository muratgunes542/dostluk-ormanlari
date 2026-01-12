const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// Get approved projects (public)
router.get('/approved', projectController.getApprovedProjects);

// All other routes require authentication
router.use(authMiddleware);

// Create project
router.post('/', projectController.createProject);

// Get user's projects
router.get('/my-projects', projectController.getUserProjects);

// Get projects by match
router.get('/match/:matchId', projectController.getProjectsByMatch);

// Update project
router.put('/:projectId', projectController.updateProject);

// Delete project
router.delete('/:projectId', projectController.deleteProject);

// Moderate project (Admin only)
router.put('/:projectId/moderate', adminMiddleware, projectController.moderateProject);

module.exports = router;
