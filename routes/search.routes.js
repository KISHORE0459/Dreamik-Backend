const router = require("express").Router();
const { saveSearch } = require("../controllers/search.controller");

router.post("/", saveSearch);

module.exports = router;
