import { HudDonutChart } from "@/registry/sauce/ui/hud-donut-chart"

const data = [
  { name: "Chrome", value: 400, color: "hsl(var(--chart-1))" },
  { name: "Safari", value: 300, color: "hsl(var(--chart-2))" },
  { name: "Firefox", value: 200, color: "hsl(var(--chart-3))" },
  { name: "Edge", value: 100, color: "hsl(var(--chart-4))" },
]

export default function DonutChartDemo() {
  return (
    <HudDonutChart
      data={data}
      size={300}
      showLegend
      showTotal
      showTooltip
      animated
      corners
    />
  )
}
