import sequelize from "./db.js";
import User from "./models/User.js";

try {
  const users = await User.findAll();
  console.log(users.map((user) => user.toJSON()));

  const usersAmit = await User.findAll({
    where: { name: "Amit" },
  });
  console.log(usersAmit.map((user) => user.toJSON()));
} catch (error) {
  console.log("Error: ", error.message);
} finally {
  await sequelize.close();
}
