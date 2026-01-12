const express = require('express');
const router = express.Router();
const matchingController = require('../controllers/matchingController');
const authMiddleware = require('../middleware/authMiddleware');

// Get matches for current user (protected)
router.get('/', authMiddleware, matchingController.getMatches);

// Create match (protected)
router.post('/', authMiddleware, matchingController.createMatch);

// Automatic match (protected)
router.post('/automatic', authMiddleware, matchingController.automaticMatch);

// Update match status (protected)
router.put('/:matchId', authMiddleware, matchingController.updateMatchStatus);

module.exports = router;
