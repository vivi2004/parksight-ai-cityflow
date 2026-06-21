const { getCongestionData } = require("../services/mlService");

exports.fetchCongestion = async (req, res) => {
  try {
    const data = await getCongestionData();

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch congestion data",
      error: error.message
    });
  }
};