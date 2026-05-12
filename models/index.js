const sequelize = require('../config/db.config');
const User = require('./User');
const Violation = require('./Violation');
const Alert = require('./Alert');
const Prediction = require('./Prediction');
const BehaviorScore = require('./BehaviorScore');
const RiskScore = require('./RiskScore');
const Analytics = require('./Analytics');

// Define Relationships if any
// Example: User.hasMany(Violation);

const db = {
  sequelize,
  User,
  Violation,
  Alert,
  Prediction,
  BehaviorScore,
  RiskScore,
  Analytics
};

module.exports = db;
