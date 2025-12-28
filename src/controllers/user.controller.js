const { status } = require("http-status");
const catchAsync = require('../utils/catchAsync');
const userService = require('../services/user.service');
const AppError = require('../utils/AppError');

const createUser = catchAsync(async (req, res) => {
  const user = await userService.createUser(req.body);
  res.status(status.CREATED).send({ success: true, data: user });
});

const getUser = catchAsync(async (req, res) => {
  const user = await userService.getUserById(req.params.userId);
  if (!user) {
    throw new AppError(status.NOT_FOUND, 'User not found');
  }
  res.status(status.OK).send({ success: true, data: user });
});

const updateUser = catchAsync(async (req, res) => {
  const user = await userService.updateUserById(req.params.userId, req.body);
  res.status(status.OK).send({ success: true, data: user });
});

const deleteUser = catchAsync(async (req, res) => {
  await userService.deleteUserById(req.params.userId);
  res.status(status.NO_CONTENT).send({ success: true });
});

module.exports = {
  createUser,
  getUser,
  updateUser,
  deleteUser,
};