const express = require("express");
const router = express.Router();

const {
  fetchInsights
} = require("../controllers/insightsController");

router.get("/", fetchInsights);

module.exports = router;