require("dotenv").config();
const app = require("./app");
const sequelize = require("./config/db");

(async () => {
  try {
    await sequelize.sync({ force: true });
    app.listen(process.env.PORT || 3000, () => {
      console.log("Server running successfully");
    });
  } catch (error) {
    console.error("Error:", error);
  }
})();
