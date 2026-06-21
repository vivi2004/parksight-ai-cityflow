import { createFileRoute, Link } from "@tanstack/react-router";
import {
  MapPin,
  Sparkles,
  ShieldAlert,
  TrendingUp,
  TrendingDown,
  Flame,
  Building2,
  Gauge,
  Radar,
  ArrowRight,
  Database,
  Brain,
  Siren,
  CheckCircle2,
} from "lucide-react";
import { LineChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, AreaChart, Area } from "recharts";
import "leaflet/dist/leaflet.css";
import {
  trend7d,
  violationsByHour,
  aiInsights,
} from "@/lib/parking-data";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard —  TrafficLens AI" },
      { name: "description", content: "AI-driven parking intelligence dashboard: hotspots, predictions, and enforcement recommendations." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
   const [dashboardData, setDashboardData] = useState<any>(null);

  useEffect(() => {
    fetch("/api/dashboard.json")
      .then((res) => res.json())
      .then((data) => setDashboardData(data))
      .catch((err) => console.error(err));
  }, []);

  if (!dashboardData) {
    return (
      <div className="p-10 text-center">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-12 px-4 py-6 sm:px-6 lg:px-8">
      <Hero />
      <Workflow />
      <KpiGrid dashboardData={dashboardData}/>
      <InsightsAndImpact/>
    </div>
  );
}

/* ───── HERO ───── */
function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border bg-sidebar text-sidebar-foreground shadow-[var(--shadow-elegant)]">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-cyan-brand/20 blur-3xl" />

      <div className="relative grid gap-10 p-8 lg:grid-cols-[1.2fr_1fr] lg:p-12">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-brand">
            <Radar className="h-3.5 w-3.5" /> Smart City · Traffic Intelligence
          </div>
          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            🚦 AI-Driven Parking <br />
            <span className="bg-gradient-to-r from-cyan-brand to-white bg-clip-text text-transparent">
              Intelligence System
            </span>
          </h1>
          <p className="max-w-xl text-base text-sidebar-foreground/75">
            Transforming parking enforcement through hotspot detection, future risk prediction,
            and intelligent deployment recommendations for authorities.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/heatmap"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition hover:scale-[1.02]"
            >
              Open Live Heatmap <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/recommendations"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-sidebar-foreground transition hover:bg-white/10"
            >
              View Recommendations
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
            <Stat label="Cities Live" value="12" />
            <Stat label="Daily Insights" value="2.4k" />
            <Stat label="Model Accuracy" value="97.33%" />
          </div>
        </div>

        {/* Theme/problem/solution stack */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-danger/40 bg-danger/10 p-5 backdrop-blur">
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-danger">
              Hackathon Theme
            </div>
            <div className="mt-1 text-base font-bold">
              Poor Visibility on Parking-Induced Congestion
            </div>
            <p className="mt-2 text-xs leading-relaxed text-sidebar-foreground/75">
              Illegal parking near commercial zones, metro stations, junctions, and busy
              markets causes traffic bottlenecks and reduces road efficiency.
            </p>
          </div>

          <div className="grid gap-3">
            <SolutionCard
              icon={<MapPin className="h-5 w-5" />}
              title="Hotspot Detection"
              body="Identify areas with recurring parking violations."
              color="text-cyan-brand"
            />
            <SolutionCard
              icon={<Sparkles className="h-5 w-5" />}
              title="Future Risk Prediction"
              body="Predict locations likely to experience violations next."
              color="text-warning"
            />
            <SolutionCard
              icon={<ShieldAlert className="h-5 w-5" />}
              title="Enforcement Prioritization"
              body="Recommend where authorities should act first."
              color="text-danger"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-2xl font-bold tracking-tight">{value}</div>
      <div className="text-[11px] uppercase tracking-wider text-sidebar-foreground/55">{label}</div>
    </div>
  );
}

function SolutionCard({ icon, title, body, color }: { icon: React.ReactNode; title: string; body: string; color: string }) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
      <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/10 ${color}`}>
        {icon}
      </div>
      <div className="min-w-0">
        <div className="text-sm font-bold">{title}</div>
        <div className="text-xs text-sidebar-foreground/65">{body}</div>
      </div>
    </div>
  );
}

/* ───── WORKFLOW ───── */
function Workflow() {
  const steps = [
    { icon: Database, title: "Historical Data", desc: "Violation records, citations, CCTV logs" },
    { icon: Flame, title: "Hotspot Detection", desc: "Cluster recurring violation zones" },
    { icon: Brain, title: "Risk Prediction", desc: "Forecast future violation likelihood" },
    { icon: Siren, title: "Enforcement Plan", desc: "Prioritize zones for patrol teams" },
    { icon: CheckCircle2, title: "Reduced Congestion", desc: "Measurable road-flow improvement" },
  ];
  return (
    <section>
      <SectionTitle eyebrow="Project Workflow" title="From raw data to enforcement action" />
      <div className="relative mt-6 grid gap-4 lg:grid-cols-5">
        {steps.map((s, i) => (
          <div key={s.title} className="relative">
            <div className="group relative h-full overflow-hidden rounded-2xl border bg-card p-5 shadow-sm transition hover:shadow-[var(--shadow-elegant)]">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-primary">
                Step 0{i + 1}
              </div>
              <div className="mt-3 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary/90 to-cyan-brand text-primary-foreground shadow-md shadow-primary/20">
                <s.icon className="h-5 w-5" />
              </div>
              <div className="mt-3 text-sm font-bold">{s.title}</div>
              <p className="mt-1 text-xs text-muted-foreground">{s.desc}</p>
            </div>
            {i < steps.length - 1 && (
              <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-primary lg:block" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───── KPI GRID ───── */
function KpiGrid({ dashboardData }: { dashboardData: any }) {
  // const cards = [
  //   { label: "Total Violations", value: kpis.totalViolations.toLocaleString(), delta: "+8.2%", up: true, icon: Flame, tone: "primary" },
  //   { label: "Hotspots Detected", value: kpis.hotspotsDetected, delta: "+3", up: true, icon: MapPin, tone: "warning" },
  //   { label: "High Risk Zones", value: kpis.highRiskZones, delta: "+2", up: true, icon: ShieldAlert, tone: "danger" },
  //   { label: "Police Stations", value: kpis.policeStations, delta: "—", up: false, icon: Building2, tone: "primary" },
  //   { label: "Today's Predictions", value: kpis.todaysPredictions, delta: "+12", up: true, icon: Sparkles, tone: "cyan" },
  //   { label: "Avg Risk Score", value: `${kpis.avgRiskScore}%`, delta: "-1.4%", up: false, icon: Gauge, tone: "success" },
  // ];
  const cards = [
    {
      label: "Total Violations",
      value: dashboardData.totalViolations?.toLocaleString(),
      delta: "+8.2%",
      up: true,
      icon: Flame,
      tone: "primary"
    },

    {
      label: "Hotspots Detected",
      value: dashboardData.hotspotsDetected,
      delta: "+3",
      up: true,
      icon: MapPin,
      tone: "warning"
    },

    {
      label: "High Risk Zones",
      value: dashboardData.highRiskZones,
      delta: "+2",
      up: true,
      icon: ShieldAlert,
      tone: "danger"
    },

    {
      label: "Today's Predictions",
      value: dashboardData.todaysPredictions,
      delta: "+12",
      up: true,
      icon: Sparkles,
      tone: "cyan"
    },

    {
      label: "Avg Risk Score",
      value: `${dashboardData.avgRiskScore}%`,
      delta: "-1.4%",
      up: false,
      icon: Gauge,
      tone: "success"
    }
  ];
  const toneMap: Record<string, string> = {
    primary: "from-primary/15 to-primary/0 text-primary",
    warning: "from-warning/15 to-warning/0 text-warning",
    danger: "from-danger/15 to-danger/0 text-danger",
    cyan: "from-cyan-brand/15 to-cyan-brand/0 text-cyan-brand",
    success: "from-success/15 to-success/0 text-success",
  };

  return (
    <section>
      <SectionTitle eyebrow="Overview" title="City-wide enforcement KPIs" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {cards.map((c) => (
          <div key={c.label} className="relative overflow-hidden rounded-2xl border bg-card p-5 shadow-sm">
            <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${toneMap[c.tone]} opacity-60 blur-2xl`} />
            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {c.label}
                </span>
                <c.icon className={`h-4 w-4 ${toneMap[c.tone].split(" ").pop()}`} />
              </div>
              <div className="mt-2 text-2xl font-bold tracking-tight">{c.value}</div>
              <div className="mt-1 flex items-center gap-1 text-xs">
                {c.up ? (
                  <TrendingUp className="h-3 w-3 text-success" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-muted-foreground" />
                )}
                <span className={c.up ? "text-success" : "text-muted-foreground"}>{c.delta}</span>
                <span className="text-muted-foreground">vs last week</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Two trend charts */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border bg-card p-5 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">7-day trend</div>
              <h3 className="text-base font-bold">Actual vs Predicted Violations</h3>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <Legend dot="bg-primary" label="Actual" />
              <Legend dot="bg-cyan-brand" label="Predicted" />
            </div>
          </div>
          <div className="mt-4 h-60">
            <ResponsiveContainer>
              <AreaChart data={trend7d}>
                <defs>
                  <linearGradient id="g-actual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g-pred" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-cyan-brand)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="var(--color-cyan-brand)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--color-border)" }} />
                <Area type="monotone" dataKey="violations" stroke="var(--color-primary)" fill="url(#g-actual)" strokeWidth={2} />
                <Area type="monotone" dataKey="predicted" stroke="var(--color-cyan-brand)" fill="url(#g-pred)" strokeWidth={2} strokeDasharray="5 4" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-5 shadow-sm">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Hourly load</div>
          <h3 className="text-base font-bold">Violations by Hour</h3>
          <div className="mt-4 h-60">
            <ResponsiveContainer>
              <LineChart data={violationsByHour}>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="hour" stroke="var(--color-muted-foreground)" fontSize={10} interval={3} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--color-border)" }} />
                <Line type="monotone" dataKey="value" stroke="var(--color-warning)" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}

function Legend({ dot, label }: { dot: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5 text-muted-foreground">
      <span className={`h-2 w-2 rounded-full ${dot}`} /> {label}
    </span>
  );
}

/* ───── INSIGHTS + IMPACT ───── */
function InsightsAndImpact() {
  const impact = [
    { title: "Reduced Congestion", desc: "Up to 28% fewer bottlenecks at hotspot intersections.", icon: Gauge },
    { title: "Faster Enforcement", desc: "Patrols reach high-risk zones 3× faster.", icon: Siren },
    { title: "Better Resource Allocation", desc: "Officer hours match demand by area & hour.", icon: ShieldAlert },
    { title: "Data-Driven Decisions", desc: "Every action backed by predictive evidence.", icon: Brain },
    { title: "Smart City Readiness", desc: "Plug-in module for any urban mobility stack.", icon: Radar },
  ];
  return (
    <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <SectionTitle eyebrow="AI Insights" title="What the model is telling us right now" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {aiInsights.slice(0, 4).map((i) => (
            <div key={i.title} className="group rounded-2xl border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {i.title}
                </span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                  i.tone === "danger" ? "bg-danger/10 text-danger" :
                  i.tone === "warning" ? "bg-warning/10 text-warning" :
                  "bg-primary/10 text-primary"
                }`}>{i.metric}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">{i.body}</p>
            </div>
          ))}
        </div>
        <Link
          to="/insights"
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2"
        >
          View all AI insights <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div>
        <SectionTitle eyebrow="System Impact" title="Expected outcomes" />
        <div className="mt-6 space-y-3">
          {impact.map((it) => (
            <div key={it.title} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-2xl border bg-card p-4 shadow-sm">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-success/15 to-primary/15 text-success">
                <it.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold">{it.title}</div>
                <div className="text-xs text-muted-foreground">{it.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</div>
      <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
    </div>
  );
}
