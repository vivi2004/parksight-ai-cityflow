// import { createFileRoute } from '@tanstack/react-router'

// export const Route = createFileRoute('/analytics')({
//   component: RouteComponent,
// })

// function RouteComponent() {
//   return <div>Hello "/analytics"!</div>
// }
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { useEffect, useState } from "react";

import {
  violationsByVehicle,
  violationsByStation,
  violationsByType,
  violationsByHour,
  violationsByDay,
} from "@/lib/parking-data";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  RadialBarChart,
  RadialBar,
} from "recharts";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics — TrafficLens AI" },
      {
        name: "description",
        content:
          "City-wide parking violation analytics across areas, vehicles, stations, and times.",
      },
    ],
  }),
  component: AnalyticsPage,
});

interface CongestionData {
  junction_clean: string;
  total_violations: string;
  total_impact: string;
  congestion_rank_score: string;
}

const COLORS = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
  "var(--color-primary)",
];

function AnalyticsPage() {
  const [congestionData, setCongestionData] = useState<CongestionData[]>([]);

  useEffect(() => {
    fetch("/api/congestion.json")
      .then((res) => res.json())
      .then((data) => setCongestionData(data.slice(0, 10)))
      .catch((err) => console.error(err));
  }, []);

  const topJunctions = congestionData.map((item) => ({
    name: item.junction_clean.replace(/^BTP\d+\s-\s/, ""),
    score: Number(item.congestion_rank_score),
    violations: Number(item.total_violations),
  }));

  return (
    <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="City Analytics"
        title="Violation Intelligence Dashboard"
        description="Deep-dive analytics across geography, vehicle types, enforcement units, and temporal patterns."
      />

      <div className="grid gap-5 lg:grid-cols-2">

        {/* REAL ML CHART */}
        <Chart
          title="Top Congested Junctions"
          subtitle="ML Congestion Impact Ranking"
        >
          <ResponsiveContainer>
            <BarChart
              data={topJunctions}
              layout="vertical"
              margin={{ left: 20 }}
            >
              <CartesianGrid
                stroke="var(--color-border)"
                strokeDasharray="3 3"
                horizontal={false}
              />

              <XAxis
                type="number"
                stroke="var(--color-muted-foreground)"
              />

              <YAxis
                dataKey="name"
                type="category"
                width={150}
                stroke="var(--color-muted-foreground)"
                fontSize={10}
              />

              <Tooltip contentStyle={tooltipStyle} />

              <Bar
                dataKey="score"
                fill="var(--color-danger)"
                radius={[0, 6, 6, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Chart>

        {/* KEEPING EXISTING CHARTS */}
        <Chart
          title="Violations by Vehicle Type"
          subtitle="Distribution across fleet types"
        >
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={violationsByVehicle}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={110}
                paddingAngle={3}
              >
                {violationsByVehicle.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </Chart>

        <Chart
          title="Violations by Police Station"
          subtitle="Jurisdictional workload"
        >
          <ResponsiveContainer>
            <BarChart data={violationsByStation}>
              <CartesianGrid
                stroke="var(--color-border)"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="name"
                stroke="var(--color-muted-foreground)"
                fontSize={10}
                angle={-20}
                textAnchor="end"
                height={60}
              />
              <YAxis
                stroke="var(--color-muted-foreground)"
                fontSize={11}
              />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar
                dataKey="value"
                fill="var(--color-chart-2)"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Chart>

        <Chart
          title="Violations by Type"
          subtitle="Most common offences"
        >
          <ResponsiveContainer>
            <RadialBarChart
              innerRadius="20%"
              outerRadius="100%"
              data={violationsByType}
              startAngle={90}
              endAngle={-270}
            >
              <RadialBar
                background
                dataKey="value"
                cornerRadius={6}
              >
                {violationsByType.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </RadialBar>

              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
            </RadialBarChart>
          </ResponsiveContainer>
        </Chart>

        <Chart
          title="Violations by Hour of Day"
          subtitle="24-hour temporal pattern"
        >
          <ResponsiveContainer>
            <LineChart data={violationsByHour}>
              <CartesianGrid
                stroke="var(--color-border)"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="hour"
                stroke="var(--color-muted-foreground)"
                fontSize={10}
                interval={2}
              />
              <YAxis
                stroke="var(--color-muted-foreground)"
                fontSize={11}
              />
              <Tooltip contentStyle={tooltipStyle} />
              <Line
                type="monotone"
                dataKey="value"
                stroke="var(--color-chart-4)"
                strokeWidth={2.5}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Chart>

        <Chart
          title="Violations by Day of Week"
          subtitle="Weekly enforcement load"
        >
          <ResponsiveContainer>
            <BarChart data={violationsByDay}>
              <CartesianGrid
                stroke="var(--color-border)"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="name"
                stroke="var(--color-muted-foreground)"
                fontSize={11}
              />
              <YAxis
                stroke="var(--color-muted-foreground)"
                fontSize={11}
              />
              <Tooltip contentStyle={tooltipStyle} />

              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {violationsByDay.map((d, i) => (
                  <Cell
                    key={i}
                    fill={
                      d.name === "Fri" || d.name === "Sat"
                        ? "var(--color-danger)"
                        : "var(--color-chart-1)"
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Chart>
      </div>
    </div>
  );
}

const tooltipStyle = {
  borderRadius: 12,
  border: "1px solid var(--color-border)",
  background: "var(--color-card)",
  fontSize: 12,
};

function Chart({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm">
      <div className="mb-4">
        <h3 className="text-base font-bold tracking-tight">
          {title}
        </h3>

        {subtitle && (
          <p className="text-xs text-muted-foreground">
            {subtitle}
          </p>
        )}
      </div>

      <div className="h-72">{children}</div>
    </div>
  );
}