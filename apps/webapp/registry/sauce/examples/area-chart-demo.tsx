import { HudAreaChart } from "@/registry/sauce/ui/hud-area-chart"

const data = [
  { month: "Jan", value: 186 },
  { month: "Feb", value: 305 },
  { month: "Mar", value: 237 },
  { month: "Apr", value: 273 },
  { month: "May", value: 209 },
  { month: "Jun", value: 314 },
]

const series = [
  {
    key: "value",
    color: "hsl(var(--chart-1))",
    name: "Revenue",
    dataKey: "value",
  },
]

export default function AreaChartDemo() {
  return (
    <HudAreaChart
      data={data}
      series={series}
      xAxisKey="month"
      height={300}
      showGrid
      showAxes
      showTooltip
      animated
    />
  )
}
