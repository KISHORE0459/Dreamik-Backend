const mysql = require("mysql");

module.exports = mysql.createPool({
  connectionLimit: 20,
  host: "153.92.15.45",
  port: "3306",
  user: "u709132829_dreamik",
  password: "dreamiK@123",
  database: "u709132829_resellerlogin",
});
