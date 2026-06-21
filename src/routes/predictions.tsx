import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, useEffect } from "react";
import { PageHeader } from "@/components/page-header";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { ArrowUpDown, Search } from "lucide-react";

export const Route = createFileRoute("/predictions")({
  head: () => ({
    meta: [
      { title: "Predictions — TrafficLens AI" },
      {
        name: "description",
        content:
          "AI-predicted future parking violation zones with risk scores and recommendations.",
      },
    ],
  }),
  component: PredictionsPage,
});

interface PredictionData {
  priority_rank: string;
  junction_clean: string;
  predicted_next_day_violations: string;
  congestion_rank_score: string;
  priority_score: string;
  recommended_officers: string;
  risk_level: string;
  avg_lat: string;
  avg_lon: string;
}

const levelStyles: Record<string, string> = {
  Critical: "bg-danger/15 text-danger border-danger/30",
  Moderate: "bg-warning/15 text-warning border-warning/30",
  Low: "bg-success/15 text-success border-success/30",
};

function PredictionsPage() {
  const [predictions, setPredictions] = useState<PredictionData[]>([]);
  const [q, setQ] = useState("");
  const [level, setLevel] = useState("all");
  const [sort, setSort] = useState<"risk" | "rank">("rank");

  useEffect(() => {
    fetch("/api/priority.json")
      .then((res) => res.json())
      .then((data) => setPredictions(data))
      .catch((err) => console.error(err));
  }, []);

  const rows = useMemo(() => {
    let r = predictions.filter((p) =>
      p.junction_clean.toLowerCase().includes(q.toLowerCase())
    );

    if (level !== "all") {
      r = r.filter((p) => p.risk_level === level);
    }

    r = [...r].sort((a, b) => {
      if (sort === "risk") {
        return Number(b.priority_score) - Number(a.priority_score);
      }

      return Number(a.priority_rank) - Number(b.priority_rank);
    });

    return r;
  }, [predictions, q, level, sort]);

  return (
    <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Forecast"
        title="Predicted Future Violation Zones"
        description="Areas expected to experience illegal parking activity based on ML forecasting."
      />

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            placeholder="Search Junction..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="pl-9"
          />
        </div>

        <Select value={level} onValueChange={setLevel}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Risk Level" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">All Levels</SelectItem>
            <SelectItem value="Critical">Critical</SelectItem>
            <SelectItem value="Moderate">Moderate</SelectItem>
            <SelectItem value="Low">Low</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={sort}
          onValueChange={(v) => setSort(v as "risk" | "rank")}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="rank">Sort By Rank</SelectItem>
            <SelectItem value="risk">Sort By Score</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-5 py-3 text-left">Rank</th>
              <th className="px-5 py-3 text-left">Junction</th>
              <th className="px-5 py-3 text-left">
                <span className="inline-flex items-center gap-1">
                  Priority Score
                  <ArrowUpDown className="h-3 w-3" />
                </span>
              </th>
              <th className="px-5 py-3 text-left">Risk Level</th>
              <th className="px-5 py-3 text-left">
                Predicted Violations
              </th>
              <th className="px-5 py-3 text-left">Officers</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((p) => (
              <tr
                key={p.priority_rank}
                className="border-t transition hover:bg-muted/30"
              >
                <td className="px-5 py-4 font-bold text-muted-foreground">
                  #{p.priority_rank}
                </td>

                <td className="px-5 py-4 font-semibold">
                  {p.junction_clean}
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-1.5 w-24 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{
                          width: `${Math.min(
                            Number(p.priority_score),
                            100
                          )}%`,
                        }}
                      />
                    </div>

                    <span className="font-mono text-xs font-bold">
                      {Number(p.priority_score).toFixed(1)}%
                    </span>
                  </div>
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                      levelStyles[p.risk_level]
                    }`}
                  >
                    {p.risk_level}
                  </span>
                </td>

                <td className="px-5 py-4">
                  {Math.round(
                    Number(p.predicted_next_day_violations)
                  )}
                </td>

                <td className="px-5 py-4">
                  Deploy {p.recommended_officers}
                </td>
              </tr>
            ))}

            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-12 text-center text-muted-foreground"
                >
                  No matching predictions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
