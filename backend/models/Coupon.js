const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Coupon = sequelize.define('Coupon', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  code: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  discountType: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      isIn: [['percentage', 'flat']],
    },
  },
  discountValue: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  minOrderAmount: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  maxUses: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  usedCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  expiresAt: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  timestamps: true,
});

module.exports = Coupon;
