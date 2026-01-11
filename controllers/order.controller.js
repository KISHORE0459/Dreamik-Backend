const { uploadOrderToFTP } = require("../services/order.service");

exports.saveOrder = async (req, res) => {
  await uploadOrderToFTP(req.body);
  res.status(201).json({ message: "Order saved successfully" });
};
