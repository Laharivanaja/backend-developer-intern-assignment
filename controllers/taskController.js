const db = require("../db");

exports.createTask = (req, res) => {
  const { title, description } = req.body;

  db.run(
    "INSERT INTO tasks (title, description, userId) VALUES (?, ?, ?)",
    [title, description, req.user.id],
    function () {
      res.json({ id: this.lastID, title, description });
    }
  );
};

exports.getTasks = (req, res) => {
  db.all("SELECT * FROM tasks", [], (err, rows) => {
    res.json(rows);
  });
};

exports.deleteTask = (req, res) => {
  db.run("DELETE FROM tasks WHERE id=?", [req.params.id], () => {
    res.json({ message: "Deleted" });
  });
};
