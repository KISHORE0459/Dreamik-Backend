const router = require("express").Router();
const {
  addReseller,
  updateReseller,
  deleteReseller,
} = require("../controllers/reseller.controller");

router.post("/", addReseller);
router.put("/:id", updateReseller);
router.delete("/:id", deleteReseller);

module.exports = router;
