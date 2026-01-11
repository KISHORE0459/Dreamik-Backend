const { Client } = require("basic-ftp");
const { PassThrough } = require("stream");
const FTP_CONFIG = require("../config/ftp.config");

/**
 * Create and return an FTP client
 */
const getFTPClient = async () => {
  const client = new Client();
  client.ftp.verbose = false;
  await client.access(FTP_CONFIG);
  return client;
};

/**
 * Upload buffer to FTP using streams
 */
const uploadBuffer = async (client, buffer, remotePath) => {
  const stream = new PassThrough();
  stream.end(buffer);
  await client.uploadFrom(stream, remotePath);
};

/**
 * Upload same file to two folders
 */
const uploadToBothFolders = async (
  client,
  buffer,
  filename,
  uploadFolder,
  displayFolder
) => {
  await uploadBuffer(client, buffer, `${uploadFolder}/${filename}`);
  await uploadBuffer(client, buffer, `${displayFolder}/${filename}`);
};

/**
 * Main upload handler (used by upload.controller.js)
 */
exports.handleFTPUpload = async (req) => {
  const client = await getFTPClient();

  try {
    const orderId = req.body.orderId;
    const uploadFolder = `/CustomerUploads/${orderId}`;
    const displayFolder = `/CustomerDisplayItems/${orderId}`;

    await client.ensureDir(uploadFolder);
    await client.ensureDir(displayFolder);

    // PAYMENT (only uploads folder)
    if (req.files?.payment) {
      await uploadBuffer(
        client,
        req.files.payment[0].buffer,
        `${uploadFolder}/Payment-${orderId}.txt`
      );
    }

    // INVOICE
    if (req.files?.invoice) {
      await uploadBuffer(
        client,
        req.files.invoice[0].buffer,
        `${uploadFolder}/InvoiceBill-${orderId}.pdf`
      );
    }

    // INFO
    if (req.files?.info) {
      await uploadToBothFolders(
        client,
        req.files.info[0].buffer,
        `Info-${orderId}.txt`,
        uploadFolder,
        displayFolder
      );
    }

    // EXCEL
    if (req.files?.excelfile) {
      await uploadToBothFolders(
        client,
        req.files.excelfile[0].buffer,
        `excelfile-${orderId}.xlsx`,
        uploadFolder,
        displayFolder
      );
    }

    // IMAGES
    if (req.files?.images) {
      for (let i = 0; i < req.files.images.length; i++) {
        await uploadToBothFolders(
          client,
          req.files.images[i].buffer,
          `${orderId}-image_${i + 1}.png`,
          uploadFolder,
          displayFolder
        );
      }
    }

    // ZIP FILES
    if (req.files?.zipfiles) {
      for (let i = 0; i < req.files.zipfiles.length; i++) {
        await uploadToBothFolders(
          client,
          req.files.zipfiles[i].buffer,
          `${orderId}-file_${i + 1}.zip`,
          uploadFolder,
          displayFolder
        );
      }
    }

    // BULK ZIP
    if (req.files?.bulkzip) {
      for (let i = 0; i < req.files.bulkzip.length; i++) {
        await uploadToBothFolders(
          client,
          req.files.bulkzip[i].buffer,
          `${orderId}-Bulk_${i + 1}.zip`,
          uploadFolder,
          displayFolder
        );
      }
    }
  } finally {
    client.close();
  }
};
