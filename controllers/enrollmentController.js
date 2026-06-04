const db = require("../config/db");

exports.enrollCourse = (req, res) => {
  const { studentId, courseId } = req.body;

  db.query(
    "INSERT INTO enrollments (studentId,courseId) VALUES (?,?)",
    [studentId, courseId],
    (err) => {
      res.json({ message: "Enrolled successfully" });
    }
  );
};

exports.getEnrollments = (req, res) => {
  db.query("SELECT * FROM enrollments", (err, result) => {
    res.json(result);
  });
};