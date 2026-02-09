
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "todo_db"
});

db.connect(err => {
  if (err) {
    console.error("MySQL Connection Error:", err);
  } else {
    console.log("MySQL Connected");
  }
});

app.get("/todos", (req, res) => {
  db.query("SELECT * FROM todos", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

app.post("/todos", (req, res) => {
  db.query("INSERT INTO todos(task) VALUES(?)", [req.body.task], (err, result) => {
    if (err) {
      console.error("Insert error:", err);
      res.status(500).json({error: err.message});
    } else {
      console.log("Task inserted");
      res.sendStatus(200);
    }
  });
});

app.delete("/todos/:id", (req, res) => {
  console.log("Delete request for id:", req.params.id);
  db.query("DELETE FROM todos WHERE id=?", [req.params.id], (err, result) => {
    if (err) {
      console.error("Delete error:", err);
      res.status(500).json({error: err.message});
    } else {
      console.log("Deleted rows:", result.affectedRows);
      res.sendStatus(200);
    }
  });
});

app.listen(3000, () => console.log("Server running on port 3000"));
