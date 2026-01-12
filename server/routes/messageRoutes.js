const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');
const authMiddleware = require('../middleware/authMiddleware');

// All message routes require authentication
router.use(authMiddleware);

// Send message
router.post('/', messageController.sendMessage);

// Get conversations
router.get('/conversations', messageController.getConversations);

// Get messages for a match
router.get('/match/:matchId', messageController.getMessages);

// Mark message as read
router.put('/:messageId/read', messageController.markAsRead);

module.exports = router;
