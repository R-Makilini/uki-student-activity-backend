const db = require("../config/db");

exports.createCourse = (req, res) => {
  const { courseName, duration, instructorName, description } = req.body;

  db.query(
    "INSERT INTO courses (courseName,duration,instructorName,description) VALUES (?,?,?,?)",
    [courseName, duration, instructorName, description],
    (err) => {
      res.json({ message: "Course created" });
    }
  );
};

exports.getCourses = (req, res) => {
  db.query("SELECT * FROM courses", (err, result) => {
    res.json(result);
  });
};