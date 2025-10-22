import { HudHeatMap } from "@/registry/sauce/ui/hud-heat-map"

const data = Array.from({ length: 365 }, (_, i) => ({
  date: new Date(2024, 0, i + 1),
  value: Math.floor(Math.random() * 100),
  label: `Day ${i + 1}`,
}))

export default function HeatMapDemo() {
  return (
    <HudHeatMap
      data={data}
      columns={7}
      cellSize={12}
      gap={2}
      maxValue={100}
      showTooltip
    />
  )
}
