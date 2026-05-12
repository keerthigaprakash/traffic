const express = require('express');
const router = express.Router();
const { getStats, getHeatmapData } = require('../controllers/dashboard.controller');
const { auth, authorize } = require('../middleware/auth.middleware');

// Security temporarily disabled for testing - Remove the comments later to enable JWT
router.get('/stats', getStats);
router.get('/heatmap', getHeatmapData);

module.exports = router;
