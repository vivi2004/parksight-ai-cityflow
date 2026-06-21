import { createFileRoute } from "@tanstack/react-router";
import { CityHeatmap } from "@/components/city-heatmap";
import { PageHeader } from "@/components/page-header";

export const Route = createFileRoute("/heatmap")({
  head: () => ({
    meta: [
      { title: "Heatmap — Traffic AI" },
      { name: "description", content: "Interactive city-wide parking violation heatmap and hotspot density visualization." },
    ],
  }),
  component: HeatmapPage,
});

function HeatmapPage() {
  return (
    <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Live Map"
        title="Parking Violation Heatmap"
        description="Visual representation of parking violation density across the city. Click any marker to inspect that hotspot."
      />
      <CityHeatmap />
    </div>
  );
}
