import express from "express";

const PORT = 3000;
const app = express();

const students = [
  { id: 1, name: "Aditya", course: "BTech" },
  { id: 2, name: "Vidya", course: "Diploma" },
  { id: 3, name: "Shreyash", course: "BTech" },
  { id: 4, name: "Ashish", course: "BCA" },
];

app.get("/students", (req, res) => {
  const { course } = req.query;

  if (course) {
    const filteredStudents = students.filter(
      (s) => s.course.toLowerCase() === course.toLowerCase(),
    );
    return res.json(filteredStudents);
  }

  res.json(students);
});

app.get("/students/:id", (req, res) => {
  const studentId = Number(req.params.id);

  const student = students.find((s) => s.id === studentId);

  if (!student) {
    return res.status(404).json({
      message: "Student not found.",
    });
  }

  res.json(student);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
