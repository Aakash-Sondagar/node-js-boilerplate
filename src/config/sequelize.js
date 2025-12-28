const { Sequelize } = require('sequelize');
const config = require('./config');
const logger = require('./logger');

const sequelize = new Sequelize(
  config.db.sequelize.name,
  config.db.sequelize.user,
  config.db.sequelize.password,
  {
    host: config.db.sequelize.host,
    port: config.db.sequelize.port,
    dialect: config.db.sequelize.dialect,
    logging: (msg) => logger.debug(msg),
  }
);

module.exports = sequelize;