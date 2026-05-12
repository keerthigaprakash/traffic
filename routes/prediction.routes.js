const express = require('express');
const router = express.Router();
const { getPredictions, getRiskScores } = require('../controllers/prediction.controller');
const { auth } = require('../middleware/auth.middleware');

// Security temporarily disabled for testing
router.get('/areas', getPredictions);
router.get('/risk-levels', getRiskScores);

module.exports = router;
