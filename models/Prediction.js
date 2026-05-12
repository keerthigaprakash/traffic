const { DataTypes } = require('sequelize');
const sequelize = require('../config/db.config');

const Prediction = sequelize.define('Prediction', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  location: {
    type: DataTypes.STRING,
    allowNull: false
  },
  riskLevel: {
    type: DataTypes.ENUM('LOW', 'MEDIUM', 'HIGH', 'CRITICAL'),
    allowNull: false
  },
  predictedTime: {
    type: DataTypes.DATE,
    allowNull: false
  },
  trafficDensity: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  factors: {
    type: DataTypes.JSONB,
    allowNull: true
  }
});

module.exports = Prediction;
