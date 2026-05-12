const { Violation, Analytics, RiskScore } = require('../models');
const { Op } = require('sequelize');

const getStats = async (req, res, next) => {
  try {
    const totalViolations = await Violation.count();
    const recentViolations = await Violation.count({
      where: {
        createdAt: {
          [Op.gte]: new Date(new Date() - 24 * 60 * 60 * 1000)
        }
      }
    });

    const violationsByType = await Violation.findAll({
      attributes: ['type', [Violation.sequelize.fn('COUNT', 'type'), 'count']],
      group: ['type']
    });

    res.json({
      success: true,
      data: {
        totalViolations,
        recentViolations,
        violationsByType
      }
    });
  } catch (error) {
    next(error);
  }
};

const getHeatmapData = async (req, res, next) => {
  try {
    const locations = await Violation.findAll({
      attributes: ['location', [Violation.sequelize.fn('COUNT', 'location'), 'intensity']],
      group: ['location']
    });
    res.json({ success: true, data: locations });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStats, getHeatmapData };
