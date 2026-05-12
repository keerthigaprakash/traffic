const { Violation, BehaviorScore, Alert } = require('../models');

const createViolation = async (req, res, next) => {
  try {
    const { type, vehicleNumber, location, confidenceScore, mediaUrl, timestamp } = req.body;
    
    // Normalize type (e.g. "Helmet Violation" -> "HELMET_VIOLATION")
    const normalizedType = type.toUpperCase().replace(/\s+/g, '_');

    const violation = await Violation.create({
      type: normalizedType,
      vehicleNumber,
      location,
      confidenceScore,
      mediaUrl,
      timestamp
    });

    // Update Behavior Score
    let behavior = await BehaviorScore.findOne({ where: { vehicleNumber } });
    if (!behavior) {
      behavior = await BehaviorScore.create({ vehicleNumber });
    }

    behavior.totalViolations += 1;
    behavior.score -= 5; // Deduct points for violation
    behavior.lastViolationDate = new Date();
    await behavior.save();

    // Trigger Alert if confidence is high
    if (confidenceScore > 0.8) {
      await Alert.create({
        title: `New Violation: ${type}`,
        message: `Vehicle ${vehicleNumber} detected for ${type} at ${location}`,
        type: 'WARNING',
        metadata: { violationId: violation.id }
      });
    }

    res.status(201).json({
      success: true,
      data: violation
    });
  } catch (error) {
    console.error('DATABASE ERROR:', error);
    next(error);
  }
};

const getViolations = async (req, res, next) => {
  try {
    const violations = await Violation.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, data: violations });
  } catch (error) {
    next(error);
  }
};

module.exports = { createViolation, getViolations };
