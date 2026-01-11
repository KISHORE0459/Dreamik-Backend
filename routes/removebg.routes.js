const router = require("express").Router();
const upload = require("../middlewares/multer.middleware");
const { removeBG } = require("../controllers/removebg.controller");

router.post("/", upload.single("image"), removeBG);

module.exports = router;
