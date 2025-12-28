const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');
const bcrypt = require('bcryptjs');

const User = sequelize.define('User', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    trim: true,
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
  role: {
    type: DataTypes.ENUM('user', 'admin'),
    defaultValue: 'user',
  },
}, {
  timestamps: true, // Adds createdAt and updatedAt
});

// --- Custom Methods (Static) ---
User.isEmailTaken = async function (email, excludeUserId) {
  const user = await this.findOne({ where: { email } });
  // If excludeUserId is provided (for update), check if ID matches
  if (user && excludeUserId && user.id === parseInt(excludeUserId)) {
    return false;
  }
  return !!user;
};

// --- Hooks (Middleware) for Password Hashing ---
User.beforeCreate(async (user) => {
  if (user.password) {
    user.password = await bcrypt.hash(user.password, 8);
  }
});

User.beforeUpdate(async (user) => {
  if (user.changed('password')) {
    user.password = await bcrypt.hash(user.password, 8);
  }
});

// --- Instance Methods ---
User.prototype.isPasswordMatch = async function (password) {
  return bcrypt.compare(password, this.password);
};

// Remove password from JSON response
User.prototype.toJSON = function () {
  const values = { ...this.get() };
  delete values.password;
  return values;
};

module.exports = User;