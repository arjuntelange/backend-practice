import pool from "./db.mjs";

try {
  const [deletedRecord] = await pool.execute(
    "DELETE FROM employees WHERE email = ?",
    ["aarav.sharma@example.com"],
  );

  console.log(deletedRecord.affectedRows);

  const [rows] = await pool.execute("SELECT * FROM employees WHERE email = ?", [
    "aarav.sharma@example.com",
  ]);

  console.log(rows.length === 0 ? "Employee deleted successfully" : rows[0]);
} catch (error) {
  console.error("Query failed:", error.message);
  process.exitCode = 1;
} finally {
  pool.end();
}
