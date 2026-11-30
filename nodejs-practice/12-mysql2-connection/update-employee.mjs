import pool from "./db.mjs";

try {
  const [updatedResult] = await pool.execute(
    "UPDATE employees SET salary = ? WHERE email = ?",
    [90000, "aarav.sharma@example.com"],
  );

  console.log(updatedResult.affectedRows);

  const [rows] = await pool.execute("SELECT * FROM employees WHERE email = ?", [
    "aarav.sharma@example.com",
  ]);

  console.log(rows[0]);
} catch (error) {
  console.error("Query failed:", error.message);
  process.exitCode = 1;
} finally {
  pool.end();
}
