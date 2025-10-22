import { HudCircularProgress } from "@/registry/sauce/ui/hud-circular-progress"

const rings = [
  { value: 65, max: 100, label: "CPU", color: "hsl(var(--chart-1))" },
  { value: 80, max: 100, label: "Memory", color: "hsl(var(--chart-2))" },
  { value: 45, max: 100, label: "Disk", color: "hsl(var(--chart-3))" },
]

export default function CircularProgressDemo() {
  return (
    <HudCircularProgress
      rings={rings}
      size={200}
      strokeWidth={12}
      showValues
      animate
    />
  )
}
