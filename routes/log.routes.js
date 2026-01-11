const router = require("express").Router();
const { uploadLogs } = require("../controllers/log.controller");

router.post("/", uploadLogs);

module.exports = router;
