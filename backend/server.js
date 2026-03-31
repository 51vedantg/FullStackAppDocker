const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let db;

/* =========================
   MySQL Connection
========================= */

function connectWithRetry() {
  db = mysql.createConnection({
    host: "mysql",
    user: "root",
    password: "root",
    database: "Docker",
    port: 3306
  });

  db.connect((err) => {
    if (err) {
      console.log("❌ Database connection failed. Retrying in 5 seconds...");
      setTimeout(connectWithRetry, 5000);
    } else {
      console.log("✅ Connected to MySQL");
      createTable();
    }
  });
}

connectWithRetry();

/* =========================
   Create Table If Not Exists
========================= */

function createTable() {
  const sql = `
    CREATE TABLE IF NOT EXISTS People (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100),
      hobby VARCHAR(100),
      color VARCHAR(100),
      age INT
    )
  `;

  db.query(sql, (err) => {
    if (err) {
      console.log("❌ Error creating table:", err);
    } else {
      console.log("✅ Table 'People' ready");
    }
  });
}

/* =========================
   Insert Data API
========================= */

app.post("/add-person", (req, res) => {
  const { name, hobby, color, age } = req.body;

  const sql = `
    INSERT INTO People (name, hobby, color, age)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, hobby, color, age], (err) => {
    if (err) {
      console.log(err);
      res.status(500).send("Error inserting data");
    } else {
      res.send("Person added successfully");
    }
  });
});

/* =========================
   Get Data API
========================= */

app.get("/people", (req, res) => {
  const sql = "SELECT * FROM People";

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      res.status(500).send("Error fetching data");
    } else {
      res.json(result);
    }
  });
});

/* =========================
   Health Check
========================= */

app.get("/", (req, res) => {
  res.send("Server is running");
});

/* =========================
   Start Server
========================= */

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});