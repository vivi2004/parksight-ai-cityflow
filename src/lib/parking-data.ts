export type Priority = "Critical" | "High" | "Medium" | "Low";
export type RiskLevel = "High" | "Medium" | "Low";

export interface Hotspot {
  id: string;
  name: string;
  violations: number;
  riskScore: number;
  peakHours: string;
  priority: Priority;
  topViolation: string;
  station: string;
  // normalized 0-100 coords for map svg
  x: number;
  y: number;
}

export const hotspots: Hotspot[] = [
  { id: "1", name: "Electronic City", violations: 245, riskScore: 92, peakHours: "6 PM - 8 PM", priority: "Critical", topViolation: "No Parking Zone", station: "Electronic City PS", x: 72, y: 78 },
  { id: "2", name: "KR Puram", violations: 218, riskScore: 85, peakHours: "5 PM - 7 PM", priority: "High", topViolation: "Footpath Parking", station: "KR Puram PS", x: 78, y: 38 },
  { id: "3", name: "HSR Layout", violations: 196, riskScore: 78, peakHours: "7 PM - 9 PM", priority: "High", topViolation: "Double Parking", station: "HSR Layout PS", x: 62, y: 70 },
  { id: "4", name: "Indiranagar", violations: 184, riskScore: 76, peakHours: "8 PM - 11 PM", priority: "High", topViolation: "No Parking Zone", station: "Indiranagar PS", x: 60, y: 48 },
  { id: "5", name: "Koramangala", violations: 172, riskScore: 74, peakHours: "7 PM - 10 PM", priority: "High", topViolation: "Junction Blocking", station: "Koramangala PS", x: 56, y: 60 },
  { id: "6", name: "MG Road", violations: 165, riskScore: 71, peakHours: "12 PM - 3 PM", priority: "Medium", topViolation: "Metro Station Area", station: "Cubbon Park PS", x: 48, y: 50 },
  { id: "7", name: "Whitefield", violations: 158, riskScore: 69, peakHours: "6 PM - 9 PM", priority: "Medium", topViolation: "Mall Frontage", station: "Whitefield PS", x: 88, y: 50 },
  { id: "8", name: "Jayanagar", violations: 142, riskScore: 64, peakHours: "10 AM - 1 PM", priority: "Medium", topViolation: "Market Area", station: "Jayanagar PS", x: 42, y: 68 },
  { id: "9", name: "Hebbal", violations: 128, riskScore: 58, peakHours: "8 AM - 10 AM", priority: "Medium", topViolation: "Junction Blocking", station: "Hebbal PS", x: 52, y: 22 },
  { id: "10", name: "Marathahalli", violations: 117, riskScore: 54, peakHours: "6 PM - 8 PM", priority: "Low", topViolation: "Footpath Parking", station: "Marathahalli PS", x: 72, y: 52 },
];

export const kpis = {
  totalViolations: 12_847,
  hotspotsDetected: 47,
  highRiskZones: 18,
  policeStations: 32,
  todaysPredictions: 156,
  avgRiskScore: 72,
};

export const violationsByArea = hotspots.map((h) => ({ name: h.name, value: h.violations }));

export const violationsByVehicle = [
  { name: "Two Wheeler", value: 4820 },
  { name: "Car", value: 5640 },
  { name: "Auto", value: 1180 },
  { name: "Commercial", value: 890 },
  { name: "Bus/Truck", value: 317 },
];

export const violationsByStation = [
  { name: "Electronic City", value: 1240 },
  { name: "KR Puram", value: 1085 },
  { name: "HSR Layout", value: 980 },
  { name: "Indiranagar", value: 905 },
  { name: "Koramangala", value: 850 },
  { name: "Whitefield", value: 780 },
  { name: "Jayanagar", value: 690 },
];

export const violationsByType = [
  { name: "No Parking Zone", value: 4120 },
  { name: "Footpath Parking", value: 2980 },
  { name: "Double Parking", value: 1840 },
  { name: "Junction Blocking", value: 1520 },
  { name: "Bus Stop Area", value: 1190 },
  { name: "Metro Frontage", value: 1197 },
];

export const violationsByHour = Array.from({ length: 24 }, (_, h) => {
  const base = 80 + Math.round(220 * Math.exp(-Math.pow(h - 18, 2) / 18));
  const secondary = Math.round(140 * Math.exp(-Math.pow(h - 11, 2) / 12));
  return { hour: `${h.toString().padStart(2, "0")}:00`, value: base + secondary };
});

export const violationsByDay = [
  { name: "Mon", value: 1620 },
  { name: "Tue", value: 1540 },
  { name: "Wed", value: 1680 },
  { name: "Thu", value: 1820 },
  { name: "Fri", value: 2310 },
  { name: "Sat", value: 2480 },
  { name: "Sun", value: 1397 },
];

export const trend7d = [
  { day: "Mon", violations: 1620, predicted: 1700 },
  { day: "Tue", violations: 1540, predicted: 1620 },
  { day: "Wed", violations: 1680, predicted: 1720 },
  { day: "Thu", violations: 1820, predicted: 1850 },
  { day: "Fri", violations: 2310, predicted: 2280 },
  { day: "Sat", violations: 2480, predicted: 2510 },
  { day: "Sun", violations: 1397, predicted: 1450 },
];

export interface Prediction {
  rank: number;
  location: string;
  riskPct: number;
  level: RiskLevel;
  peak: string;
  recommendation: string;
}

export const predictions: Prediction[] = [
  { rank: 1, location: "Electronic City", riskPct: 92, level: "High", peak: "6 PM - 8 PM", recommendation: "Deploy enforcement team immediately" },
  { rank: 2, location: "KR Puram", riskPct: 85, level: "High", peak: "5 PM - 7 PM", recommendation: "Increase monitoring during peak hours" },
  { rank: 3, location: "HSR Layout", riskPct: 78, level: "Medium", peak: "7 PM - 9 PM", recommendation: "Schedule targeted patrols" },
  { rank: 4, location: "Indiranagar", riskPct: 76, level: "Medium", peak: "8 PM - 11 PM", recommendation: "Coordinate with restaurants for valet zones" },
  { rank: 5, location: "Koramangala", riskPct: 74, level: "Medium", peak: "7 PM - 10 PM", recommendation: "Install no-parking signage at junctions" },
  { rank: 6, location: "MG Road", riskPct: 71, level: "Medium", peak: "12 PM - 3 PM", recommendation: "Tow-truck standby during lunch hours" },
  { rank: 7, location: "Whitefield", riskPct: 69, level: "Medium", peak: "6 PM - 9 PM", recommendation: "Patrol around mall entrances" },
  { rank: 8, location: "Jayanagar", riskPct: 64, level: "Medium", peak: "10 AM - 1 PM", recommendation: "Market area enforcement drive" },
  { rank: 9, location: "Hebbal", riskPct: 58, level: "Low", peak: "8 AM - 10 AM", recommendation: "Morning peak monitoring" },
  { rank: 10, location: "Marathahalli", riskPct: 54, level: "Low", peak: "6 PM - 8 PM", recommendation: "Awareness campaigns" },
];

export const aiInsights = [
  {
    title: "Most Problematic Area",
    body: "Electronic City shows consistently high parking violation density and should be prioritized for enforcement.",
    metric: "245 violations",
    tone: "danger" as const,
  },
  {
    title: "Highest Risk Zone",
    body: "Electronic City leads with a 92% predicted risk score for the next 24 hours.",
    metric: "92% risk",
    tone: "danger" as const,
  },
  {
    title: "Peak Violation Hours",
    body: "Evenings between 6 PM and 8 PM account for 41% of all violations city-wide.",
    metric: "6 PM – 8 PM",
    tone: "warning" as const,
  },
  {
    title: "Most Common Violation",
    body: "No-parking-zone violations dominate, accounting for nearly 1 in 3 incidents.",
    metric: "32% of total",
    tone: "primary" as const,
  },
  {
    title: "Most Affected Station",
    body: "Electronic City Police Station jurisdiction reports the highest volume across the city.",
    metric: "1,240 cases",
    tone: "primary" as const,
  },
  {
    title: "Weekend Effect",
    body: "Friday and Saturday together contribute 37% of weekly violations — recommend weekend strike teams.",
    metric: "+37% weekend",
    tone: "warning" as const,
  },
];
