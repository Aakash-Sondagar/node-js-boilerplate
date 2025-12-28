const mongoose = require('mongoose');
const { Sequelize } = require('sequelize');
const { status } = require('http-status');
const config = require('../config/config');
const logger = require('../config/logger');
const AppError = require('../utils/AppError');

// 1. CONVERT ERRORS
const errorConverter = (err, req, res, next) => {
  let error = err;
  if (!(error instanceof AppError)) {
    const statusCode =
      error.statusCode || error instanceof mongoose.Error || error instanceof Sequelize.BaseError ? status.BAD_REQUEST : status.INTERNAL_SERVER_ERROR;
    const message = error.message || status[statusCode];
    error = new AppError(statusCode, message, false, err.stack);
  }
  next(error);
};

// 2. HANDLE ERRORS
const errorHandler = (err, req, res, next) => {
  let { statusCode, message } = err;

  // --- CRITICAL FAILSAFE ---
  // If http-status library fails or statusCode is undefined, force it to 500
  if (!statusCode || typeof statusCode !== 'number') {
    statusCode = status.INTERNAL_SERVER_ERROR;
    message = 'Internal Server Error';
  }
  // -------------------------

  if (config.env === 'production' && !err.isOperational) {
    statusCode = status.INTERNAL_SERVER_ERROR;
    message = 'Internal Server Error';
  }

  res.locals.errorMessage = err.message;

  const response = {
    success: false, // <--- Uniform Success Flag
    code: statusCode,
    message,
    ...(config.env === 'development' && { stack: err.stack }),
  };

  if (config.env === 'development') {
    logger.error(err);
  }

  res.status(statusCode).send(response);
};

module.exports = {
  errorConverter,
  errorHandler,
};