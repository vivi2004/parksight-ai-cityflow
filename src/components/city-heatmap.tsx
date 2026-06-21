import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
} from "react-leaflet";

interface HeatmapPoint {
  cluster_id: string;
  violation_count: string;
  congestion_score: string;
  avg_lat: string;
  avg_lon: string;
  top_junction: string;
  main_road_pct: string;
}

function getRiskColor(score: number) {
  if (score >= 3500) return "#ef4444";
  if (score >= 1500) return "#f59e0b";
  return "#22c55e";
}

function getRiskLabel(score: number) {
  if (score >= 3500) return "High Risk";
  if (score >= 1500) return "Medium Risk";
  return "Low Risk";
}

export function CityHeatmap() {
  const [heatmapData, setHeatmapData] = useState<HeatmapPoint[]>([]);
  const [active, setActive] = useState<HeatmapPoint | null>(null);

  useEffect(() => {
    fetch("/api/heatmap.json")
      .then((res) => res.json())
      .then((data) => {
        setHeatmapData(data);

        if (data.length > 0) {
          setActive(data[0]);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
      
      {/* MAP */}
      <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
        <MapContainer
          center={[12.9716, 77.5946]}
          zoom={12}
          style={{
            height: "600px",
            width: "100%",
          }}
        >
          <TileLayer
            attribution="OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {heatmapData.map((cluster) => {
            const score = Number(cluster.congestion_score);

            return (
              <CircleMarker
                key={cluster.cluster_id}
                center={[
                  Number(cluster.avg_lat),
                  Number(cluster.avg_lon),
                ]}
                radius={Math.min(
                  20,
                  Math.max(
                    6,
                    Number(cluster.violation_count) / 100
                  )
                )}
                pathOptions={{
                  color: getRiskColor(score),
                  fillColor: getRiskColor(score),
                  fillOpacity: 0.7,
                  weight: 2,
                }}
                eventHandlers={{
                  click: () => setActive(cluster),
                }}
              />
            );
          })}
        </MapContainer>
      </div>

      {/* SIDE PANEL */}
      {active && (
        <aside className="rounded-2xl border bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Selected Cluster
              </div>

              <h3 className="mt-1 text-lg font-bold">
                {active.top_junction}
              </h3>
            </div>

            <span
              className="rounded-full px-3 py-1 text-xs font-bold text-white"
              style={{
                backgroundColor: getRiskColor(
                  Number(active.congestion_score)
                ),
              }}
            >
              {getRiskLabel(
                Number(active.congestion_score)
              )}
            </span>
          </div>

          <div className="mt-5 space-y-3">
            <Row
              label="Cluster ID"
              value={active.cluster_id}
            />

            <Row
              label="Violations"
              value={active.violation_count}
            />

            <Row
              label="Congestion Score"
              value={Number(
                active.congestion_score
              ).toFixed(2)}
            />

            <Row
              label="Latitude"
              value={Number(active.avg_lat).toFixed(6)}
            />

            <Row
              label="Longitude"
              value={Number(active.avg_lon).toFixed(6)}
            />

            <Row
              label="Main Road %"
              value={`${(
                Number(active.main_road_pct) * 100
              ).toFixed(1)}%`}
            />
          </div>

          <div className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-3 text-xs">
            Click any hotspot marker on the map to inspect cluster details.
          </div>
        </aside>
      )}
    </div>
  );
}

function Row({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-dashed border-border/60 pb-2">
      <span className="text-muted-foreground">
        {label}
      </span>

      <span className="font-semibold">
        {value}
      </span>
    </div>
  );
}