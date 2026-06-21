const {
  getHeatmapData,
  getCongestionData,
  getPriorityData
} = require("../services/mlService");

exports.fetchDashboard = async (req, res) => {
  try {

    const heatmap = await getHeatmapData();
    const congestion = await getCongestionData();
    const priority = await getPriorityData();

    const totalViolations = heatmap.reduce(
      (sum, item) => sum + Number(item.violation_count || 0),
      0
    );

    const hotspotsDetected = heatmap.length;

    const highRiskZones = priority.filter(
      item =>
        item.risk_level === "Critical" ||
        item.risk_level === "High" ||
        item.risk_level === "Moderate"
    ).length;

    const todaysPredictions = Math.round(
      priority.reduce(
        (sum, item) => sum + Number(item.predicted_next_day_violations || 0),
        0
      )
    );

    const avgRiskScore = Math.round(
      priority.reduce(
        (sum, item) => sum + Number(item.priority_score || 0),
        0
      ) / (priority.length || 1)
    );

    const dashboard = {
      // Legacy keys
      totalHotspots: heatmap.length,
      avgCongestion:
        Math.round(
          congestion.reduce(
            (sum, item) =>
              sum +
              Number(item.congestion_rank_score),
            0
          ) / (congestion.length || 1)
        ),
      criticalZones:
        priority.filter(
          item =>
            item.risk_level === "Critical"
        ).length,

      // Frontend expected keys
      totalViolations,
      hotspotsDetected,
      highRiskZones,
      todaysPredictions,
      avgRiskScore
    };

    res.status(200).json(dashboard);

  } catch (error) {

    res.status(500).json({
      message: "Dashboard Error",
      error: error.message
    });

  }
};