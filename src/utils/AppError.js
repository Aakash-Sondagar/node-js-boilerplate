class AppError extends Error {
  constructor(statusCode, message, isOperational = true, stack = '') {
    super(message);
    this.statusCode = statusCode;
    // isOperational=true means "We predicted this might happen" (e.g., user input error).
    // isOperational=false means "This is a bug/crash" (e.g., database disconnect).
    this.isOperational = isOperational;
    
    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

module.exports = AppError;