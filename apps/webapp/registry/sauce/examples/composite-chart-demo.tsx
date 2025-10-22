import { HudCompositeChart } from "@/registry/sauce/ui/hud-composite-chart"

const data = [
  { month: "Jan", revenue: 186, expenses: 80, profit: 106 },
  { month: "Feb", revenue: 305, expenses: 200, profit: 105 },
  { month: "Mar", revenue: 237, expenses: 120, profit: 117 },
  { month: "Apr", revenue: 273, expenses: 190, profit: 83 },
  { month: "May", revenue: 209, expenses: 130, profit: 79 },
  { month: "Jun", revenue: 314, expenses: 140, profit: 174 },
]

const lines = [
  {
    key: "profit",
    color: "hsl(var(--chart-1))",
    name: "Profit",
    dataKey: "profit",
  },
]

const bars = [
  {
    key: "revenue",
    color: "hsl(var(--chart-2))",
    name: "Revenue",
    dataKey: "revenue",
  },
  {
    key: "expenses",
    color: "hsl(var(--chart-3))",
    name: "Expenses",
    dataKey: "expenses",
  },
]

export default function CompositeChartDemo() {
  return (
    <HudCompositeChart
      data={data}
      lines={lines}
      bars={bars}
      xAxisKey="month"
      height={300}
      showGrid
      showAxes
      showTooltip
      showLegend
      animated
    />
  )
}
