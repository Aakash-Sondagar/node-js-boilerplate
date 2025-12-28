const mongoose = require('mongoose');
const config = require('./config');
const logger = require('./logger');
const sequelize = require('./sequelize');

const MAX_RETRIES = 5;
const RETRY_DELAY = 5000; // 5 seconds

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const connectWithRetry = async (connectFn, name) => {
  let attempts = 0;
  while (attempts < MAX_RETRIES) {
    try {
      await connectFn();
      logger.info(`Connected to ${name}`);
      return;
    } catch (error) {
      attempts++;
      logger.error(`${name} connection error: ${error.message}`);

      if (attempts >= MAX_RETRIES) {
        logger.error(`Failed to connect to ${name} after ${MAX_RETRIES} attempts. Exiting...`);
        process.exit(1);
      }

      logger.info(`Retrying in ${RETRY_DELAY / 1000} seconds... (Attempt ${attempts}/${MAX_RETRIES})`);
      await wait(RETRY_DELAY);
    }
  }
};

const connectToMongoDB = async () => {
  await mongoose.connect(config.db.mongoose.url, config.db.mongoose.options);
};

const connectToSQL = async () => {
  await sequelize.authenticate();
  logger.info(`Authenticated with SQL Database (${config.db.sequelize.dialect})`);
  // await sequelize.sync({ alter: true });
  // logger.info('SQL Models Synced');
};

const connectDB = async () => {
  if (config.db.type === 'nosql') {
    await connectWithRetry(connectToMongoDB, 'MongoDB');
  } else if (config.db.type === 'sql') {
    await connectWithRetry(connectToSQL, 'SQL Database');
  } else {
    throw new Error('Invalid DB_TYPE specified in .env');
  }
};

module.exports = {
  connectDB
};