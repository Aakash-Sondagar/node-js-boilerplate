const { status } = require("http-status");
const User = require('../models/user.model');
const AppError = require('../utils/AppError');

const createUser = async (userBody) => {
  if (await User.isEmailTaken(userBody.email)) {
    throw new AppError(status.BAD_REQUEST, 'Email already taken');
  }
  return User.create(userBody);
};

const getUserById = async (id) => {
  return User.findByPk(id);
};

const updateUserById = async (userId, updateBody) => {
  const user = await getUserById(userId);
  if (!user) {
    throw new AppError(status.NOT_FOUND, 'User not found');
  }
  if (updateBody.email && (await User.isEmailTaken(updateBody.email, userId))) {
    throw new AppError(status.BAD_REQUEST, 'Email already taken');
  }

  Object.assign(user, updateBody);
  await user.save();
  return user;
};

const deleteUserById = async (userId) => {
  const user = await getUserById(userId);
  if (!user) {
    throw new AppError(status.NOT_FOUND, 'User not found');
  }
  await user.destroy();
  return user;
};

module.exports = {
  createUser,
  getUserById,
  updateUserById,
  deleteUserById,
};