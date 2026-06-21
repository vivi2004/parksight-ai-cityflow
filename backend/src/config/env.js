require("dotenv").config();

module.exports = {
  PORT: process.env.PORT || 5000,
  ML_API_URL: process.env.ML_API_URL
};