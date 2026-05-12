const { DataTypes } = require('sequelize');
const sequelize = require('../config/db.config');

const Analytics = sequelize.define('Analytics', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  totalViolations: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  violationByType: {
    type: DataTypes.JSONB, // Stores count per type
    defaultValue: {}
  },
  peakTrafficHours: {
    type: DataTypes.JSONB,
    defaultValue: []
  }
});

module.exports = Analytics;
