const router = require("express").Router();
const { saveOrder } = require("../controllers/order.controller");

router.post("/", saveOrder);

module.exports = router;
