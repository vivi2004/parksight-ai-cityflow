const { getPriorityData } = require("../services/mlService");

exports.fetchPriority = async (req, res) => {
  try {
    const data = await getPriorityData();

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch priority data",
      error: error.message
    });
  }
};