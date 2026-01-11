const router = require("express").Router();
const { retrieveOrderFiles } = require("../controllers/retrieve.controller");

router.get("/:orderId", retrieveOrderFiles);

module.exports = router;
