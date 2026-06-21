
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { useEffect, useState } from "react";
import { AlertOctagon, Clock, Siren } from "lucide-react";

export const Route = createFileRoute("/recommendations")({
  head: () => ({
    meta: [
      {
        title: "Recommendations — TrafficLens AI",
      },
      {
        name: "description",
        content:
          "Prioritized enforcement recommendations for authorities based on AI risk analysis.",
      },
    ],
  }),
  component: RecommendationsPage,
});

interface RecommendationData {
  priority_rank: string;
  junction_clean: string;
  predicted_next_day_violations: string;
  priority_score: string;
  best_patrol_slot: string;
  recommended_officers: string;
  risk_level: string;
  avg_lat: string;
  avg_lon: string;
}

function RecommendationsPage() {
  const [data, setData] = useState<RecommendationData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/priority.json")
      .then((res) => res.json())
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching recommendations:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="p-8 text-center">
        Loading recommendations...
      </div>
    );
  }

  return (
    <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Action Center"
        title="Recommended Enforcement Priorities"
        description="AI-generated ranked deployment plan for police and traffic enforcement teams."
      />

      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {data.slice(0, 12).map((item) => {
          const badge = getBadge(item.risk_level);

          return (
            <article
              key={`${item.priority_rank}-${item.junction_clean}`}
              className="relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm transition hover:shadow-lg"
            >
              <div className="absolute right-0 top-0 h-32 w-32 bg-gradient-to-bl from-danger/15 to-transparent blur-2xl" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                    Priority #{item.priority_rank}
                  </div>

                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${badge.cls}`}
                  >
                    {badge.label}
                  </span>
                </div>

                <h3 className="mt-2 text-lg font-bold tracking-tight">
                  {item.junction_clean}
                </h3>

                <div className="text-xs text-muted-foreground">
                  Enforcement Zone
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3 border-y py-4">
                  <Stat
                    label="Score"
                    value={`${Math.round(
                      Number(item.priority_score)
                    )}`}
                    accent="text-danger"
                  />

                  <Stat
                    label="Predicted"
                    value={`${Math.round(
                      Number(item.predicted_next_day_violations)
                    )}`}
                  />

                  <Stat
                    label="Officers"
                    value={item.recommended_officers}
                  />
                </div>

                <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 rounded-xl bg-primary/5 p-3">
                  <Siren className="mt-0.5 h-4 w-4 shrink-0 text-primary" />

                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-primary">
                      Suggested Action
                    </div>

                    <p className="text-sm font-medium">
                      Deploy {item.recommended_officers} officers during{" "}
                      {item.best_patrol_slot}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    Patrol Slot: {item.best_patrol_slot}
                  </span>

                  <span className="inline-flex items-center gap-1">
                    <AlertOctagon className="h-3.5 w-3.5" />
                    Risk Level: {item.risk_level}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function getBadge(risk: string) {
  switch (risk?.toLowerCase()) {
    case "critical":
      return {
        label: "Critical",
        cls: "bg-danger text-danger-foreground",
      };

    case "high":
      return {
        label: "High",
        cls: "bg-warning text-warning-foreground",
      };

    case "medium":
      return {
        label: "Medium",
        cls: "bg-primary/15 text-primary border border-primary/30",
      };

    default:
      return {
        label: "Low",
        cls: "bg-green-500/20 text-green-700",
      };
  }
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: string;
}) {
  return (
    <div>
      <div className={`text-lg font-bold ${accent ?? ""}`}>
        {value}
      </div>

      <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
    </div>
  );
}
