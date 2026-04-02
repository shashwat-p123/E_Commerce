const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const bcrypt = require('bcryptjs');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  avatar: {
    type: DataTypes.STRING,
    defaultValue: 'https://res.cloudinary.com/demo/image/upload/v1/default_avatar',
  },
  phone: {
    type: DataTypes.STRING,
  },
  addresses: {
    // SQLite doesn't support arrays natively, so we store JSON string
    type: DataTypes.JSON,
    defaultValue: '[]',
    get() {
      const rawValue = this.getDataValue('addresses');
      return typeof rawValue === 'string' ? JSON.parse(rawValue || '[]') : rawValue;
    },
    set(value) {
      if(value && typeof value !== 'string') {
        this.setDataValue('addresses', JSON.stringify(value));
      } else {
        this.setDataValue('addresses', value);
      }
    }
  },
  role: {
    type: DataTypes.STRING,
    defaultValue: 'user',
    validate: {
      isIn: [['user', 'admin']],
    },
  },
  wishlist: {
    type: DataTypes.JSON, // Array of product IDs
    defaultValue: '[]',
    get() {
      const rawValue = this.getDataValue('wishlist');
      return typeof rawValue === 'string' ? JSON.parse(rawValue || '[]') : rawValue;
    },
    set(value) {
      if(value && typeof value !== 'string') {
        this.setDataValue('wishlist', JSON.stringify(value));
      } else {
        this.setDataValue('wishlist', value);
      }
    }
  },
  isBlocked: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  resetPasswordToken: {
    type: DataTypes.STRING,
  },
  resetPasswordExpire: {
    type: DataTypes.DATE,
  },
}, {
  hooks: {
    beforeSave: async (user) => {
      if (user.changed('password')) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
      }
    },
  },
});

// Instance method to match password
User.prototype.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = User;
