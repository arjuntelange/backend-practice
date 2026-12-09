import sequelize from "./db.js";
import User from "./models/User.js";

try {
  const updatedResult = await User.update(
    {
      name: "Sneha",
    },
    {
      where: { email: "snehal@example.com" },
    },
  );
  console.log("Updated Result: ", updatedResult);

  const updateConfirm = await User.findOne({
    where: { email: "snehal@example.com" },
  });
  console.log("Update Confirmation: ", updateConfirm.toJSON());
} catch (error) {
  console.log("Error: ", error.message);
  process.exitCode = 1;
} finally {
  await sequelize.close();
}
