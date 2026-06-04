const db = require("../config/db");

exports.submitTask = (req, res) => {
  const { studentId, taskId, courseId, submissionText } = req.body;

  db.query(
    "INSERT INTO task_submissions (studentId,taskId,courseId,submissionText) VALUES (?,?,?,?,?)",
    [studentId, taskId, courseId, submissionText],
    (err) => {
      res.json({ message: "Task submitted" });
    }
  );
};

exports.getSubmissions = (req, res) => {
  db.query("SELECT * FROM task_submissions", (err, result) => {
    res.json(result);
  });
};