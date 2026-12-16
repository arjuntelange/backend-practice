import sequelize from "./db.js";
import "./models/associations.js";

try {
  await sequelize.sync();
} catch (error) {
  console.log("Error: ", error.message);
} finally {
  await sequelize.close();
}
