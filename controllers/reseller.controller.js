const pool = require("../config/db.config");

exports.addReseller = (req, res) => {
  const data = req.body;

  pool.query(
    "SELECT * FROM Reseller WHERE id=? OR email=?",
    [data.id, data.email],
    (err, results) => {
      if (results.length)
        return res.status(400).json({ message: "Reseller exists" });

      pool.query(
        `INSERT INTO Reseller 
        (name,id,email,password,mobileno,whatsappno,address1,address2,pincode,
         district,state,landmark,products,walkin,chekin,courier,offercount)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
        [
          data.name,
          data.id,
          data.email,
          data.password,
          data.mobileno,
          data.whatsappno,
          data.address1,
          data.address2,
          data.pincode,
          data.district,
          data.state,
          data.landmark,
          JSON.stringify(data.products),
          data.walkin,
          data.chekin,
          data.courier,
          data.offercount,
        ],
        () => res.json({ message: "Reseller added" })
      );
    }
  );
};

exports.updateReseller = (req, res) => {
  const id = req.params.id;

  pool.query(`UPDATE Reseller SET ? WHERE id=?`, [req.body, id], () =>
    res.json({ message: "Reseller updated" })
  );
};

exports.deleteReseller = (req, res) => {
  pool.query("DELETE FROM Reseller WHERE id=?", [req.params.id], () =>
    res.json({ message: "Reseller deleted" })
  );
};
