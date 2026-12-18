import sequelize from "./db.js";
import { User, Task } from "./models/associations.js";

try {
  const record = await User.findOne({
    where: { email: "snehal@example.com" },
  });
  console.log(record.toJSON());

  const newTask = await Task.create({
    title: "Practice MongoDB",
    userId: record.id,
  });
  console.log("New task added: ", newTask);

  const userTask = await User.findOne({
    where: { email: "snehal@example.com" },
    include: [Task],
  });
  console.log(userTask.toJSON());
} catch (error) {
  console.log("Error: ", error.message);
  process.exitCode = 1;
} finally {
  await sequelize.close();
}
