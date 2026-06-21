const express = require("express");
const router = express.Router();

const {
  fetchCongestion
} = require("../controllers/congestionController");

router.get("/", fetchCongestion);

module.exports = router;