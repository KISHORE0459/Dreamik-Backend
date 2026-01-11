const { Client } = require("basic-ftp");
const fs = require("fs");
const path = require("path");
const unzipper = require("unzipper");
const FTP_CONFIG = require("../config/ftp.config");

exports.retrieveFromFTP = async (orderId) => {
  const client = new Client();
  client.ftp.verbose = false;

  await client.access(FTP_CONFIG);

  const displayRoot = "/CustomerDisplayItems";

  // Find matching folder
  const folders = await client.list(displayRoot);
  const folder = folders.find((f) => f.name.includes(orderId));

  if (!folder) throw new Error("Order folder not found");

  const folderPath = `${displayRoot}/${folder.name}`;

  // Download ZIP
  const files = await client.list(folderPath);
  const zip = files.find((f) => f.name.endsWith(".zip"));
  if (!zip) throw new Error("ZIP not found");

  const localZip = path.join(__dirname, `${zip.name}`);
  await client.downloadTo(localZip, `${folderPath}/${zip.name}`);

  // Extract
  const extractPath = path.join(__dirname, `extracted_${orderId}`);
  await fs.promises.mkdir(extractPath, { recursive: true });

  await fs
    .createReadStream(localZip)
    .pipe(unzipper.Extract({ path: extractPath }))
    .promise();

  // Read product details (.txt)
  const txtFile = files.find((f) => f.name.endsWith(".txt"));
  let productDetails = {};

  if (txtFile) {
    const localTxt = path.join(__dirname, txtFile.name);
    await client.downloadTo(localTxt, `${folderPath}/${txtFile.name}`);
    productDetails = JSON.parse(await fs.promises.readFile(localTxt, "utf-8"));
    fs.unlinkSync(localTxt);
  }

  // Read images
  const imageFiles = await fs.promises.readdir(extractPath);
  const images = [];

  for (const file of imageFiles) {
    if (file.endsWith(".png") || file.endsWith(".jpg")) {
      const buffer = await fs.promises.readFile(path.join(extractPath, file));
      images.push({
        name: file,
        type: "image",
        content: buffer.toString("base64"),
      });
    }
  }

  // Cleanup
  fs.unlinkSync(localZip);
  fs.rmSync(extractPath, { recursive: true, force: true });
  client.close();

  return {
    folderName: folder.name,
    files: [
      ...images,
      {
        name: "productDetails.txt",
        type: "text",
        content: productDetails,
      },
    ],
  };
};
