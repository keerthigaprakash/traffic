const express = require('express');
const router = express.Router();

const authRoutes = require('./auth.routes');
const violationRoutes = require('./violation.routes');
const dashboardRoutes = require('./dashboard.routes');
const predictionRoutes = require('./prediction.routes');

router.use('/auth', authRoutes);
router.use('/violations', violationRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/predictions', predictionRoutes);

module.exports = router;
