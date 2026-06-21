const { getCongestionData } = require("../services/mlService");

exports.fetchRecommendations = async (req, res) => {

  try {

    const congestion = await getCongestionData();

    const recommendations = congestion.map(area => {

      let action = "";

      if (area.score >= 90) {
        action = "Deploy towing squad immediately";
      }
      else if (area.score >= 75) {
        action = "Increase traffic personnel";
      }
      else if (area.score >= 50) {
        action = "Monitor area closely";
      }
      else {
        action = "No immediate action required";
      }

      return {
        area: area.area,
        congestionScore: area.score,
        recommendation: action
      };
    });

    res.status(200).json(recommendations);

  } catch (error) {

    res.status(500).json({
      message: "Recommendation Error",
      error: error.message
    });

  }
};