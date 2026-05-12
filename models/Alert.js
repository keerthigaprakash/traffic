const { DataTypes } = require('sequelize');
const sequelize = require('../config/db.config');

const Alert = sequelize.define('Alert', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  type: {
    type: DataTypes.ENUM('CRITICAL', 'WARNING', 'INFO'),
    defaultValue: 'INFO'
  },
  targetRole: {
    type: DataTypes.STRING,
    defaultValue: 'police'
  },
  isRead: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  metadata: {
    type: DataTypes.JSONB,
    allowNull: true
  }
});

module.exports = Alert;
