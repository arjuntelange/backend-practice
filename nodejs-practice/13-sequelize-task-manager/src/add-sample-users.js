import sequelize from "./db.js";
import User from "./models/User.js";

try {
  const newUsers = await User.bulkCreate([
    { name: "Ashish", email: "ashish@example.com" },
    { name: "Snehal", email: "snehal@example.com" },
    { name: "Radhika", email: "radhika@example.com" },
  ]);

  console.log(
    "Added:",
    newUsers.map((user) => user.toJSON()),
  );
} catch (error) {
  console.error("Error:", error.message);
  process.exitCode = 1;
} finally {
  await sequelize.close();
}
