const { DataTypes } = require('sequelize');
const sequelize = require('../config/db.config');

const BehaviorScore = sequelize.define('BehaviorScore', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  vehicleNumber: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false
  },
  score: {
    type: DataTypes.INTEGER,
    defaultValue: 100 // Starting score
  },
  totalViolations: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  lastViolationDate: {
    type: DataTypes.DATE
  }
});

module.exports = BehaviorScore;
