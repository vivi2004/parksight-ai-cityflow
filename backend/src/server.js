const express = require("express");
const cors = require("cors");

const { PORT } = require("./config/env");

const dashboardRoute = require("./routes/dashboard");
const heatmapRoute = require("./routes/heatmap");
const congestionRoute = require("./routes/congestion");
const priorityRoute = require("./routes/priority");
const recommendationRoute = require("./routes/recommendations");


const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/dashboard", dashboardRoute);
app.use("/api/heatmap", heatmapRoute);
app.use("/api/congestion", congestionRoute);
app.use("/api/priority", priorityRoute);
app.use("/api/recommendations", recommendationRoute);



app.get("/", (req, res) => {
  res.json({
    project: "ParkSight AI CityFlow Backend",
    status: "Running"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});