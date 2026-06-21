const { getHeatmapData } = require("../services/mlService");

exports.fetchHeatmap = async (req, res) => {
  try {
    const data = await getHeatmapData();

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch heatmap data",
      error: error.message
    });
  }
};