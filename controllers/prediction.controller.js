const { Prediction, RiskScore } = require('../models');

const getPredictions = async (req, res, next) => {
  try {
    const predictions = await Prediction.findAll({
      order: [['predictedTime', 'ASC']]
    });
    res.json({ success: true, data: predictions });
  } catch (error) {
    next(error);
  }
};

const getRiskScores = async (req, res, next) => {
  try {
    const scores = await RiskScore.findAll();
    res.json({ success: true, data: scores });
  } catch (error) {
    next(error);
  }
};

module.exports = { getPredictions, getRiskScores };
