const { retrieveFromFTP } = require("../services/retrieve.service");

exports.retrieveOrderFiles = async (req, res) => {
  try {
    const { orderId } = req.params;
    const data = await retrieveFromFTP(orderId);
    res.json(data);
  } catch (error) {
    console.error("Retrieve error:", error);
    res.status(500).json({ error: "Failed to retrieve files" });
  }
};
