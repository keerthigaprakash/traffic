const { DataTypes } = require('sequelize');
const sequelize = require('../config/db.config');

const RiskScore = sequelize.define('RiskScore', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  location: {
    type: DataTypes.STRING,
    allowNull: false
  },
  accidentRisk: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  zoneType: {
    type: DataTypes.ENUM('RESIDENTIAL', 'COMMERCIAL', 'HIGHWAY', 'SCHOOL_ZONE'),
    allowNull: false
  }
});

module.exports = RiskScore;
