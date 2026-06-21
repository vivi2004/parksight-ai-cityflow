const path = require("path");

const {
  readCSV
} = require("./dataService");

const getPriorityData = async () => {

  const filePath = path.join(
    __dirname,
    "../data/enforcement_recommendations.csv"
  );

  return await readCSV(filePath);

};

const getCongestionData = async () => {

  const filePath = path.join(
    __dirname,
    "../data/junction_impact_rankings.csv"
  );

  return await readCSV(filePath);
};

const getHeatmapData= async () => {

  const filePath = path.join(
    __dirname,
    "../data/hotspot_clusters.csv"
  );

  return await readCSV(filePath);
};

module.exports = {
  getPriorityData,
  getCongestionData,
  getHeatmapData
};