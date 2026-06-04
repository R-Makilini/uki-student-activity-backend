const db = require("../config/db");

exports.markAttendance = (req, res) => {
  const { studentId, courseId, date, status } = req.body;

  db.query(
    "INSERT INTO attendance (studentId,courseId,date,status) VALUES (?,?,?,?)",
    [studentId, courseId, date, status],
    (err) => {
      res.json({ message: "Attendance marked" });
    }
  );
};

exports.getAttendance = (req, res) => {
  db.query("SELECT * FROM attendance", (err, result) => {
    res.json(result);
  });
};