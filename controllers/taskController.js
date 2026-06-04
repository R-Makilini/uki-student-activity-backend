const db = require("../config/db");

exports.createTask = (req, res) => {
  const { courseId, title, description, dueDate, priority } = req.body;

  db.query(
    "INSERT INTO tasks (courseId,title,description,dueDate,priority) VALUES (?,?,?,?,?)",
    [courseId, title, description, dueDate, priority],
    (err) => {
      res.json({ message: "Task created" });
    }
  );
};

exports.getTasks = (req, res) => {
  db.query("SELECT * FROM tasks", (err, result) => {
    res.json(result);
  });
};