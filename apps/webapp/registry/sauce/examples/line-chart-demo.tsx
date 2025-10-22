import { HudLineChart } from "@/registry/sauce/ui/hud-line-chart"

const data = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 273, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "Jun", desktop: 314, mobile: 140 },
]

const series = [
  {
    key: "desktop",
    color: "hsl(var(--chart-1))",
    name: "Desktop",
    dataKey: "desktop",
  },
  {
    key: "mobile",
    color: "hsl(var(--chart-2))",
    name: "Mobile",
    dataKey: "mobile",
  },
]

export default function LineChartDemo() {
  return (
    <HudLineChart
      data={data}
      series={series}
      xAxisKey="month"
      height={300}
      showGrid
      showAxes
      showTooltip
      showDots
      animated
    />
  )
}
