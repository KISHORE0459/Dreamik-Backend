const router = require("express").Router();
const upload = require("../middlewares/multer.middleware");
const { uploadFiles } = require("../controllers/upload.controller");

router.post(
  "/",
  upload.fields([
    { name: "payment" },
    { name: "info" },
    { name: "images" },
    { name: "zipfiles" },
    { name: "bulkzip" },
    { name: "excelfile" },
    { name: "invoice" },
  ]),
  uploadFiles
);

module.exports = router;
