const pool = require("../config/db.config");

exports.login = (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM Reseller WHERE name = ? AND password = ?";

  pool.query(sql, [username, password], (err, result) => {
    if (err) return res.status(500).json({ error: "DB Error" });

    if (result.length > 0) {
      res.json({ success: true, user: result[0] });
    } else {
      res.json({ success: false, message: "Invalid credentials" });
    }
  });
};
