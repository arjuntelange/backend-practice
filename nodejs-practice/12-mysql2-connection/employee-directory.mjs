import pool from "./db.mjs";

const employees = [
  [
    "Aarav",
    "Sharma",
    "aarav.sharma@example.com",
    "Engineering",
    85000,
    "2024-03-15",
  ],
  [
    "Ananya",
    "Patel",
    "ananya.patel@example.com",
    "Product",
    92000,
    "2023-11-01",
  ],
  [
    "Rohan",
    "Deshmukh",
    "rohan.deshmukh@example.com",
    "Marketing",
    68000,
    "2025-01-20",
  ],
  ["Priya", "Nair", "priya.nair@example.com", "Finance", 78000, "2024-07-10"],
  [
    "Vikram",
    "Kulkarni",
    "vikram.kulkarni@example.com",
    "Operations",
    74000,
    "2024-09-05",
  ],
  [
    "Kavya",
    "Reddy",
    "kavya.reddy@example.com",
    "Human Resources",
    65000,
    "2025-02-12",
  ],
];

try {
  for (const emp of employees) {
    const [insertResult] = await pool.execute(
      "INSERT INTO employees (first_name, last_name, email, department, salary, hired_on) VALUES (?, ?, ?, ?, ?, ?)",
      emp,
    );

    const [rows] = await pool.execute(
      "SELECT * FROM employees WHERE employee_id = ?",
      [insertResult.insertId],
    );

    console.log(rows[0]);
  }
} catch (error) {
  console.error("Query failed:", error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
