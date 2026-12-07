
const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "real_estate_db"
});

db.connect((err) => {
  if (err) {
    console.log("Database Connection Failed:", err.message);
    return;
  }

  console.log("MySQL Database Connected Successfully!");
});

module.exports = db;
