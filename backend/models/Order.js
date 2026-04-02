const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  items: {
    type: DataTypes.JSON, // array of { productId, name, image, price, qty, size }
    allowNull: false,
    get() {
      const rawValue = this.getDataValue('items');
      return typeof rawValue === 'string' ? JSON.parse(rawValue || '[]') : rawValue;
    },
    set(value) {
      if(value && typeof value !== 'string') {
        this.setDataValue('items', JSON.stringify(value));
      } else {
        this.setDataValue('items', value);
      }
    }
  },
  shippingAddress: {
    type: DataTypes.JSON, // { street, city, state, pincode, type }
    allowNull: false,
    get() {
      const rawValue = this.getDataValue('shippingAddress');
      return typeof rawValue === 'string' ? JSON.parse(rawValue || '{}') : rawValue;
    },
    set(value) {
      if(value && typeof value !== 'string') {
        this.setDataValue('shippingAddress', JSON.stringify(value));
      } else {
        this.setDataValue('shippingAddress', value);
      }
    }
  },
  paymentInfo: {
    type: DataTypes.JSON, // { razorpayOrderId, razorpayPaymentId, status }
    allowNull: false,
    get() {
      const rawValue = this.getDataValue('paymentInfo');
      return typeof rawValue === 'string' ? JSON.parse(rawValue || '{}') : rawValue;
    },
    set(value) {
      if(value && typeof value !== 'string') {
        this.setDataValue('paymentInfo', JSON.stringify(value));
      } else {
        this.setDataValue('paymentInfo', value);
      }
    }
  },
  coupon: {
    type: DataTypes.JSON, // { code, discount }
    get() {
      const rawValue = this.getDataValue('coupon');
      return typeof rawValue === 'string' ? JSON.parse(rawValue || 'null') : rawValue;
    },
    set(value) {
      if(value && typeof value !== 'string') {
        this.setDataValue('coupon', JSON.stringify(value));
      } else {
        this.setDataValue('coupon', value);
      }
    }
  },
  subtotal: {
    type: DataTypes.FLOAT,
    defaultValue: 0.0,
    allowNull: false,
  },
  shippingCost: {
    type: DataTypes.FLOAT,
    defaultValue: 0.0,
    allowNull: false,
  },
  discountTotal: {
    type: DataTypes.FLOAT,
    defaultValue: 0.0,
    allowNull: false,
  },
  total: {
    type: DataTypes.FLOAT,
    defaultValue: 0.0,
    allowNull: false,
  },
  orderStatus: {
    type: DataTypes.STRING,
    defaultValue: 'Pending',
    validate: {
      isIn: [['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled']],
    },
  },
  statusTimeline: {
    type: DataTypes.JSON, // array of { status, timestamp }
    defaultValue: '[]',
    get() {
      const rawValue = this.getDataValue('statusTimeline');
      return typeof rawValue === 'string' ? JSON.parse(rawValue || '[]') : rawValue;
    },
    set(value) {
      if(value && typeof value !== 'string') {
        this.setDataValue('statusTimeline', JSON.stringify(value));
      } else {
        this.setDataValue('statusTimeline', value);
      }
    }
  },
  deliveredAt: {
    type: DataTypes.DATE,
  },
}, {
  timestamps: true,
});

module.exports = Order;
