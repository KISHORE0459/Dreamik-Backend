const { saveLogsToFTP } = require("../services/log.service");
const { getUserIP } = require("../utils/ip.util");

exports.uploadLogs = async (req, res) => {
  await saveLogsToFTP(getUserIP(req), req.body);
  res.json({ message: "Logs stored" });
};
