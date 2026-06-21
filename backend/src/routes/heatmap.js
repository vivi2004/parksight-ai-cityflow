const express = require("express");
const router = express.Router();

const {
  fetchHeatmap
} = require("../controllers/heatmapController");

router.get("/", fetchHeatmap);

module.exports = router;