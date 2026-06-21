import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      {
        title: "AI Insights — TrafficLens AI",
      },
      {
        name: "description",
        content:
          "Smart AI-generated insights about parking violations, hotspots, and enforcement priorities.",
      },
    ],
  }),
  component: InsightsPage,
});

interface Insight {
  title: string;
  metric: string;
  body: string;
  tone: "danger" | "warning" | "primary";
}

function toneClasses(tone: "danger" | "warning" | "primary") {
  switch (tone) {
    case "danger":
      return {
        bar: "bg-danger",
        chip: "bg-danger/10 text-danger",
        glow: "from-danger/15",
      };

    case "warning":
      return {
        bar: "bg-warning",
        chip: "bg-warning/10 text-warning",
        glow: "from-warning/15",
      };

    default:
      return {
        bar: "bg-primary",
        chip: "bg-primary/10 text-primary",
        glow: "from-primary/15",
      };
  }
}

function InsightsPage() {
  const [insights, setInsights] = useState<Insight[]>([]);
  const [summary, setSummary] = useState("");

  useEffect(() => {
    Promise.all([
      fetch("/api/heatmap.json").then((r) => r.json()),
      fetch("/api/priority.json").then((r) => r.json()),
      fetch("/api/congestion.json").then((r) => r.json()),
    ])
      .then(([heatmap, priority, congestion]) => {
        const topCluster = heatmap[0];
        const topPriority = priority[0];
        const topCongestion = congestion[0];

        const generatedInsights: Insight[] = [
          {
            title: "Most Problematic Cluster",
            metric: Number(
              topCluster.violation_count
            ).toLocaleString(),
            body: `${topCluster.top_junction} records the highest violation density among all detected clusters.`,
            tone: "danger",
          },

          {
            title: "Highest Predicted Risk",
            metric: topPriority.risk_level,
            body: `${topPriority.junction_clean} is expected to face ${Math.round(
              Number(topPriority.predicted_next_day_violations)
            )} violations tomorrow.`,
            tone: "danger",
          },

          {
            title: "Top Congestion Zone",
            metric: Math.round(
              Number(topCongestion.congestion_rank_score)
            ).toString(),
            body: `${topCongestion.junction_clean} has the highest congestion impact score in the city.`,
            tone: "warning",
          },

          {
            title: "Priority Enforcement Area",
            metric: `Rank #${topPriority.priority_rank}`,
            body: `${topPriority.junction_clean} should receive immediate enforcement deployment.`,
            tone: "primary",
          },

          {
            title: "Recommended Officers",
            metric: `${topPriority.recommended_officers} Officers`,
            body: `AI recommends deploying ${topPriority.recommended_officers} officers during peak enforcement windows.`,
            tone: "primary",
          },

          {
            title: "Patrol Window",
            metric: topPriority.best_patrol_slot || "Peak Hours",
            body: `The optimal patrol schedule suggested by the model for maximum impact.`,
            tone: "warning",
          },
        ];

        setInsights(generatedInsights);

        setSummary(
          `${topPriority.junction_clean} is currently the highest priority enforcement zone. The ML model predicts elevated parking violations and congestion impact around this location. Targeted deployment during ${topPriority.best_patrol_slot || "peak hours"} is recommended to improve traffic flow.`
        );
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="AI Insights"
        title="What the model is telling us"
        description="Auto-generated insights derived directly from the ML model outputs."
        actions={
          <div className="inline-flex items-center gap-2 rounded-xl border bg-card px-3 py-2 text-xs font-semibold text-primary">
            <Sparkles className="h-4 w-4" />
            Live ML Analysis
          </div>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {insights.map((i) => {
          const t = toneClasses(i.tone);

          return (
            <article
              key={i.title}
              className="relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-elegant)]"
            >
              <div
                className={`absolute right-0 top-0 h-24 w-24 bg-gradient-to-bl ${t.glow} to-transparent blur-2xl`}
              />

              <div
                className={`absolute left-0 top-0 h-full w-1 ${t.bar}`}
              />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    {i.title}
                  </span>

                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${t.chip}`}
                  >
                    {i.metric}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-foreground/85">
                  {i.body}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      <div className="rounded-2xl border bg-gradient-to-br from-primary/5 via-card to-cyan-brand/10 p-6 shadow-sm">
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-primary">
          <Sparkles className="h-4 w-4" />
          Model Summary
        </div>

        <p className="mt-2 max-w-3xl text-base leading-relaxed text-foreground/85">
          {summary}
        </p>
      </div>
    </div>
  );
}