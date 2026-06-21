const { getInsightsData } = require("../services/mlService");

exports.fetchInsights = async (req, res) => {
  try {
    const data = await getInsightsData();
    res.json(data);
  } catch (err) {
    res.status(500).json({
      message: "Error fetching insights",
      error: err.message
    });
  }
};