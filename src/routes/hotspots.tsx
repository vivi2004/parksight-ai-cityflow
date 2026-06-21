import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Clock, Flame, MapPin } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/hotspots")({
  head: () => ({
    meta: [
      { title: "Hotspots — TrafficLens AI" },
      {
        name: "description",
        content:
          "Identified parking violation hotspots across the city with ML-generated congestion scores.",
      },
    ],
  }),
  component: HotspotsPage,
});

interface HotspotData {
  cluster_id: string;
  violation_count: string;
  congestion_score: string;
  avg_lat: string;
  avg_lon: string;
  top_junction: string;
}

function getPriority(score: number) {
  if (score >= 100000) return "Critical";
  if (score >= 5000) return "High";
  if (score >= 1000) return "Medium";
  return "Low";
}

const priorityStyles: Record<string, string> = {
  Critical: "bg-danger text-danger-foreground",
  High: "bg-danger/15 text-danger border border-danger/30",
  Medium: "bg-warning/15 text-warning border border-warning/30",
  Low: "bg-success/15 text-success border border-success/30",
};

function HotspotsPage() {
  const [hotspots, setHotspots] = useState<HotspotData[]>([]);

  useEffect(() => {
    fetch("/api/heatmap.json")
      .then((res) => res.json())
      .then((data) => setHotspots(data))
      .catch((err) => console.error(err));
  }, []);
  const maxScore = 
  hotspots.length > 0
    ? Math.max(
        ...hotspots.map((h) =>
          Number(h.congestion_score)
        )
      )
    : 1;

  return (
    <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Detected Zones"
        title="ML Detected Parking Hotspots"
        description="Clusters identified by the ML model using parking violation density and congestion impact."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {hotspots.map((h, idx) => {
          const score = Number(h.congestion_score);
          const priority = getPriority(score);

          return (
            <article
              key={h.cluster_id}
              className="group relative overflow-hidden rounded-2xl border bg-card p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]"
            >
              <div className="absolute right-4 top-4 text-3xl font-black text-muted/30">
                #{(idx + 1).toString().padStart(2, "0")}
              </div>

              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                Cluster #{h.cluster_id}
              </div>

              <h3 className="mt-2 text-lg font-bold tracking-tight">
                {h.top_junction}
              </h3>

              <div className="mt-4 flex items-end justify-between">
                <div>
                  <div className="text-3xl font-bold leading-none">
                    {Number(h.violation_count).toLocaleString()}
                  </div>

                  <div className="text-xs text-muted-foreground">
                    violations
                  </div>
                </div>

                <RiskRing score={score} maxScore={maxScore}/>
              </div>

              <div className="mt-4 space-y-2 border-t border-dashed pt-3 text-xs">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  Lat: {Number(h.avg_lat).toFixed(4)}
                </div>

                <div className="flex items-center gap-2 text-muted-foreground">
                  <Flame className="h-3.5 w-3.5" />
                  Congestion Score: {Math.round(score)}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${priorityStyles[priority]}`}
                >
                  {priority}
                </span>

                <span className="text-[11px] font-semibold text-primary">
                  View →
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function RiskRing({
  score,
  maxScore,
}: {
  score: number;
  maxScore: number;
}) {
  const normalized = Math.min(
    (score / maxScore) * 100,
    100
  );

  const color =
    normalized >= 80
      ? "var(--color-danger)"
      : normalized >= 50
      ? "var(--color-warning)"
      : "var(--color-success)";

  const c = 2 * Math.PI * 22;
  const offset = c - (normalized / 100) * c;

  return (
    <div className="relative grid h-16 w-16 place-items-center">
      <svg viewBox="0 0 56 56" className="absolute inset-0 -rotate-90">
        <circle
          cx="28"
          cy="28"
          r="22"
          stroke="var(--color-border)"
          strokeWidth="5"
          fill="none"
        />

        <circle
          cx="28"
          cy="28"
          r="22"
          stroke={color}
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>

      <div
        className="text-sm font-bold"
        style={{ color }}
      >
        {Math.round(normalized)}%
      </div>
    </div>
  );
}
