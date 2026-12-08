import User from "./models/User.js";
import sequelize from "./db.js";

try {
  const newUser = await User.create({
    name: "Amit",
    email: "amit@example.com",
  });
  console.log("Added: ", newUser.toJSON());

  const findUser = await User.findOne({
    where: { email: "amit@example.com" },
  });
  console.log("Found: ", findUser.toJSON());
} catch (error) {
  console.error("Something went wrong: ", error.message);
  process.exitCode = 1;
} finally {
  await sequelize.close();
}
