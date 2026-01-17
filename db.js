const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DB_NAME,        
  process.env.DB_USER,        
  process.env.DB_PASSWORD,  
  {
    host: process.env.DB_HOST,
    dialect:'mysql',
  },
);

sequelize
  .authenticate()
  .then(() => {
    console.log("MySQL connected successfully");
  })
  .catch((error) => {
    console.error("DB connection error:", error);
  });

module.exports = sequelize;
