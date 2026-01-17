const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Subcategory = sequelize.define("Subcategory", {
  name: DataTypes.STRING,
});

module.exports = Subcategory;
