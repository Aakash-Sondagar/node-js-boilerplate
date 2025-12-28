const app = require('./src/app');
const config = require('./src/config/config');
const logger = require('./src/config/logger');
const { connectDB } = require('./src/config/dbManager');

let server;

// 1. Connect to Database, THEN start the server
connectDB().then(() => {
  logger.info('Database connection established successfully');
  
  server = app.listen(config.port, () => {
    logger.info(`Environment: ${config.env}`);
    logger.info(`Database Type: ${config.db.type}`);
    logger.info(`Server running on port ${config.port}`);
  });
}).catch((err) => {
  logger.error('Failed to connect to Database:', err);
  process.exit(1);
});

// 2. Handle Graceful Shutdowns (Advanced)
// If the server crashes or receives a kill signal, close connections properly
const exitHandler = () => {
  if (server) {
    server.close(() => {
      logger.info('Server closed');
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
};

const unexpectedErrorHandler = (error) => {
  logger.error('Unexpected Error:', error);
  exitHandler();
};

// Catch unhandled promise rejections (e.g. failed async DB calls)
process.on('uncaughtException', unexpectedErrorHandler);
process.on('unhandledRejection', unexpectedErrorHandler);

// Catch kill signals (e.g. Docker stopping the container)
process.on('SIGTERM', () => {
  logger.info('SIGTERM received');
  if (server) {
    server.close();
  }
});