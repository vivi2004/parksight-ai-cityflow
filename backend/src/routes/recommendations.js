const express = require("express");
const router = express.Router();

const {
  fetchRecommendations
} = require("../controllers/recommendationController");

router.get("/", fetchRecommendations);

module.exports = router;