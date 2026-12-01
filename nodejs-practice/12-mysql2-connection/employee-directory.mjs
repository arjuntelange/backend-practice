import pool from "./db.mjs";
import readline from "node:readline/promises";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let choice;

try {
  do {
    console.log("\n****** Menu ******");
    console.log("1. List employees");
    console.log("2. Add employee");
    console.log("3. Update salary by email");
    console.log("4. Delete employee by email");
    console.log("0. Exit");

    choice = await rl.question("Enter your choice: ");

    switch (choice.trim()) {
      case "1": {
        const [rows] = await pool.execute("SELECT * FROM employees");
        console.table(rows);
        break;
      }

      case "2": {
        const empList = [];
        const count = Number(
          await rl.question("How many employees do you want to add: ")
        );

        for (let i = 0; i < count; i++) {
          console.log(`\n--- Employee ${i + 1} ---`);
          const first_name = await rl.question("First name: ");
          const last_name = await rl.question("Last name: ");
          const email = await rl.question("Email: ");
          const department = await rl.question("Department: ");
          const salary = Number(await rl.question("Salary: "));
          const hired_on = await rl.question("Hired date (YYYY-MM-DD): ");

          empList.push([
            first_name,
            last_name,
            email,
            department,
            salary,
            hired_on,
          ]);
        }

        for (const empData of empList) {
          const [insertResult] = await pool.execute(
            "INSERT INTO employees (first_name, last_name, email, department, salary, hired_on) VALUES (?, ?, ?, ?, ?, ?)",
            empData
          );

          const [rows] = await pool.execute(
            "SELECT * FROM employees WHERE employee_id = ?",
            [insertResult.insertId]
          );

          console.log("Inserted:", rows[0]);
        }
        break;
      }

      case "3": {
        const email = await rl.question("Enter email of employee to update salary: ");
        const newSalary = Number(await rl.question("Enter new salary: "));

        const [updatedResult] = await pool.execute(
          "UPDATE employees SET salary = ? WHERE email = ?",
          [newSalary, email]
        );

        console.log("Rows updated:", updatedResult.affectedRows);
        break;
      }

      case "4": {
        const email = await rl.question("Enter email of employee to be deleted: ");

        const [deletedRecord] = await pool.execute(
          "DELETE FROM employees WHERE email = ?",
          [email]
        );

        console.log("Rows deleted:", deletedRecord.affectedRows);
        break;
      }

      case "0":
        console.log("Exiting...");
        break;

      default:
        console.log("Invalid Input: Enter a number from 0-4");
        break;
    }
  } while (choice.trim() !== "0");
} catch (error) {
  console.error("Operation failed:", error.message);
  process.exitCode = 1;
} finally {
  rl.close(); 
  await pool.end();
}
