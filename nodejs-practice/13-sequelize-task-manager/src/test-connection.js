import sequelize from "./db.js";

async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Connection to the database failed:", error.message);
    process.exitCode = 1;
  } finally {
    sequelize.close();
  }
}

testConnection();
