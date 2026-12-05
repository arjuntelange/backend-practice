import sequelize from "./db.js";
import User from "./models/User.js";

try {
  await User.sync();
  console.log("The users table is ready.");
} catch (error) {
  console.error("Could not create the users table:", error.message);
  process.exitCode = 1;
} finally {
  await sequelize.close();
}
