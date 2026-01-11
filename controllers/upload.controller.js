const { handleFTPUpload } = require("../services/ftp.service");

exports.uploadFiles = async (req, res) => {
  try {
    await handleFTPUpload(req);
    res.json({ message: "Files uploaded successfully" });
  } catch (err) {
    res.status(500).json({ error: "Upload failed" });
  }
};
