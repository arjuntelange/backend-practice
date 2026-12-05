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

/* PS C:\Coding\backend-practice\nodejs-practice\13-sequelize-task-manager> node .\src\create-user.js                               
Executing (default): INSERT INTO `user` (`id`,`name`,`email`) VALUES (DEFAULT,?,?);
Added:  { id: 1, name: 'Amit', email: 'amit@example.com' }
Executing (default): SELECT `id`, `name`, `email` FROM `user` AS `User` WHERE `User`.`email` = 'amit@example.com';
Found:  { id: 1, name: 'Amit', email: 'amit@example.com' } */