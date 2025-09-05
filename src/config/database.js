const { Sequelize } = require("sequelize");
const config = require("./");

const sequelize = new Sequelize(
  config.database.DB_NAME,
  config.database.DB_USERNAME,
  config.database.DB_PASSWORD,
  {
    host: config.database.DB_HOST,
    dialect: config.database.DB_DIALECT,
    logging: false,
  }
);

module.exports = sequelize;
