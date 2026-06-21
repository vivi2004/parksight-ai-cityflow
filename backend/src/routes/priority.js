const express = require("express");
const router = express.Router();

const {
  fetchPriority
} = require("../controllers/priorityController");

router.get("/", fetchPriority);

module.exports = router;