const pool = require("../config/db.config");

exports.getCoupons = (req, res) => {
  pool.query("SELECT * FROM coupons", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.addCoupon = (req, res) => {
  pool.query(
    `INSERT INTO coupons 
    (coupon_name,coupon_code,coupon_value,coupon_discount_mode,
     coupon_start,coupon_end,coupon_count,coupon_usage_count,
     coupon_status,coupon_applicable_products)
     VALUES (?,?,?,?,?,?,?,?,?,?)`,
    Object.values(req.body),
    () => res.json({ message: "Coupon added" })
  );
};

exports.updateCoupon = (req, res) => {
  pool.query("UPDATE coupons SET ? WHERE id=?", [req.body, req.params.id], () =>
    res.json({ message: "Coupon updated" })
  );
};

exports.deleteCoupon = (req, res) => {
  pool.query("DELETE FROM coupons WHERE id=?", [req.params.id], () =>
    res.json({ message: "Coupon deleted" })
  );
};
