const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Product = sequelize.define('Product', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  brand: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  images: {
    type: DataTypes.JSON, // { url, public_id } array
    defaultValue: '[]',
    get() {
      const rawValue = this.getDataValue('images');
      return typeof rawValue === 'string' ? JSON.parse(rawValue || '[]') : rawValue;
    },
    set(value) {
      if(value && typeof value !== 'string') {
        this.setDataValue('images', JSON.stringify(value));
      } else {
        this.setDataValue('images', value);
      }
    }
  },
  price: {
    type: DataTypes.FLOAT,
    defaultValue: 0.0,
    allowNull: false,
  },
  originalPrice: {
    type: DataTypes.FLOAT,
    defaultValue: 0.0,
  },
  discount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  stock: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    allowNull: false,
  },
  sizes: {
    type: DataTypes.JSON, // array of sizes ["S", "M", "L"]
    defaultValue: '[]',
    get() {
      const rawValue = this.getDataValue('sizes');
      return typeof rawValue === 'string' ? JSON.parse(rawValue || '[]') : rawValue;
    },
    set(value) {
      if(value && typeof value !== 'string') {
        this.setDataValue('sizes', JSON.stringify(value));
      } else {
        this.setDataValue('sizes', value);
      }
    }
  },
  tags: {
    type: DataTypes.JSON,
    defaultValue: '[]',
    get() {
      const rawValue = this.getDataValue('tags');
      return typeof rawValue === 'string' ? JSON.parse(rawValue || '[]') : rawValue;
    },
    set(value) {
      if(value && typeof value !== 'string') {
        this.setDataValue('tags', JSON.stringify(value));
      } else {
        this.setDataValue('tags', value);
      }
    }
  },
  rating: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  numReviews: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  reviews: {
    type: DataTypes.JSON, // array of { user, name, rating, comment, createdAt }
    defaultValue: '[]',
    get() {
      const rawValue = this.getDataValue('reviews');
      return typeof rawValue === 'string' ? JSON.parse(rawValue || '[]') : rawValue;
    },
    set(value) {
      if(value && typeof value !== 'string') {
        this.setDataValue('reviews', JSON.stringify(value));
      } else {
        this.setDataValue('reviews', value);
      }
    }
  },
  isFeatured: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  timestamps: true,
});

module.exports = Product;
