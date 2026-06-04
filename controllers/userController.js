const db = require("../config/db");

exports.getUsers = (req, res) => {
  db.query("SELECT id,name,email,role FROM users", (err, result) => {
    res.json(result);
  });
};

exports.getUserById = (req, res) => {
  db.query(
    "SELECT id,name,email,role FROM users WHERE id=?",
    [req.params.id],
    (err, result) => {
      res.json(result[0]);
    }
  );
};

exports.updateUser = (req, res) => {
  const { name, email } = req.body;

  db.query(
    "UPDATE users SET name=?, email=? WHERE id=?",
    [name, email, req.params.id],
    (err) => {
      res.json({ message: "User updated" });
    }
  );
};

exports.deleteUser = (req, res) => {
  db.query("DELETE FROM users WHERE id=?", [req.params.id], (err) => {
    res.json({ message: "User deleted" });
  });
};
