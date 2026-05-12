const express = require('express');
const router = express.Router();
const { createViolation, getViolations } = require('../controllers/violation.controller');
const { auth, authorize } = require('../middleware/auth.middleware');

// Public or AI-specific endpoint (can be secured with an API key if needed)
router.post('/', createViolation);

// Protected routes
// Security temporarily disabled for testing
router.get('/', getViolations);

module.exports = router;
