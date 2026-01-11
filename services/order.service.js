const { Client } = require("basic-ftp");
const fs = require("fs");
const os = require("os");
const path = require("path");
const Papa = require("papaparse");
const { Parser } = require("json2csv");
const FTP_CONF = require("../config/ftp.config");

exports.uploadOrderToFTP = async (order) => {
  const client = new Client();
  const dir = "/CustomerOrders";
  const file = "cusorders.csv";
  const temp = path.join(os.tmpdir(), file);

  await client.access(FTP_CONF);
  await client.ensureDir(dir);

  let orders = [];
  try {
    await client.downloadTo(temp, `${dir}/${file}`);
    const csv = fs.readFileSync(temp, "utf8");
    orders = Papa.parse(csv, { header: true }).data;
  } catch {}

  orders.push(order);

  const parser = new Parser({ fields: Object.keys(order) });
  fs.writeFileSync(temp, parser.parse(orders));

  await client.uploadFrom(temp, `${dir}/${file}`);
  client.close();
};
