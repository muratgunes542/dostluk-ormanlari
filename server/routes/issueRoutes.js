const express = require('express');
const router = express.Router();
const issueController = require('../controllers/issueController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// All routes require authentication
router.use(authMiddleware);

// Report issue
router.post('/', issueController.reportIssue);

// Get user's issues
router.get('/my-issues', issueController.getUserIssues);

// Admin routes
router.get('/all', adminMiddleware, issueController.getAllIssues);
router.put('/:issueId', adminMiddleware, issueController.updateIssue);

module.exports = router;
