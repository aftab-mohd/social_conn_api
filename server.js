import express from "express";
import fs from "fs";

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

const file = "./data/students.json";
if (!fs.existsSync(file)) fs.writeFileSync(file, "[]");

// GET all students
app.get("/api/students", (req, res) => {
  try {
    const students = JSON.parse(fs.readFileSync(file));
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: "Cannot read student data" });
  }
});

// POST add new student
app.post("/api/students", (req, res) => {
  const { name, age, course, year, status } = req.body;

  if (!name || !course || !year || !age || age <= 0)
    return res.status(400).json({ error: "Invalid input" });

  const students = JSON.parse(fs.readFileSync(file));

  const newStudent = {
    id: Date.now(),
    name,
    age,
    course,
    year,
    status: status || "active",
  };

  students.push(newStudent);
  fs.writeFileSync(file, JSON.stringify(students, null, 2));
  res.status(201).json(newStudent);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
