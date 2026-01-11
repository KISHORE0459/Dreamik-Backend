const { Client } = require("basic-ftp");
const fs = require("fs");
const os = require("os");
const path = require("path");
const FTP_CONF = require("../config/ftp.config");

exports.saveLogsToFTP = async (ip, logs) => {
  const client = new Client();
  const file = `${ip}_${Date.now()}.json`;
  const temp = path.join(os.tmpdir(), file);

  fs.writeFileSync(temp, JSON.stringify(logs, null, 2));
  await client.access(FTP_CONF);
  await client.ensureDir("/Userlogs");
  await client.uploadFrom(temp, `/Userlogs/${file}`);
  client.close();
};
