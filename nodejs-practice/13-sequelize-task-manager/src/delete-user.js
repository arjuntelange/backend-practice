import sequelize from "./db.js";
import User from "./models/User.js";

try {
  const deletedResult = await User.destroy({
    where: { email: "radhika@example.com" },
  });

  console.log("Affected Rows: ", deletedResult);

  const deleteConfirm = await User.findOne({
    where: { email: "radhika@example.com" },
  });

  console.log("Delete Confirmation: ", deleteConfirm);
} catch (error) {
  console.log("Error: ", error.message);
  process.exitCode = 1;
} finally {
  sequelize.close();
}


// PS C:\Coding\backend-practice\nodejs-practice\13-sequelize-task-manager> node .\src\delete-user.js
// Executing (default): DELETE FROM `user` WHERE `email` = 'radhika@example.com'
// Affected Rows:  1
// Executing (default): SELECT `id`, `name`, `email` FROM `user` AS `User` WHERE `User`.`email` = 'radhika@example.com';
// Delete Confirmation:  null