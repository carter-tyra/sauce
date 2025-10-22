import { HudRadarChart } from "@/registry/sauce/ui/hud-radar-chart"

const data = [
  { subject: "Sales", A: 120, B: 110 },
  { subject: "Marketing", A: 98, B: 130 },
  { subject: "Development", A: 86, B: 130 },
  { subject: "Support", A: 99, B: 100 },
  { subject: "IT", A: 85, B: 90 },
  { subject: "Admin", A: 65, B: 85 },
]

const series = [
  { key: "A", color: "hsl(var(--chart-1))", name: "Team A", dataKey: "A" },
  { key: "B", color: "hsl(var(--chart-2))", name: "Team B", dataKey: "B" },
]

export default function RadarChartDemo() {
  return (
    <HudRadarChart
      data={data}
      series={series}
      angleKey="subject"
      size={400}
      showGrid
      showAxes
      showTooltip
      animated
    />
  )
}
