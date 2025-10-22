import { HudRadialChart } from "@/registry/sauce/ui/hud-radial-chart"

const data = [
  { name: "A", value: 80 },
  { name: "B", value: 45 },
  { name: "C", value: 25 },
]

export default function RadialChartDemo() {
  return (
    <HudRadialChart
      data={data}
      dataKey="value"
      nameKey="name"
      size={300}
      showTooltip
      showValue
      animated
      glowEffect
    />
  )
}
