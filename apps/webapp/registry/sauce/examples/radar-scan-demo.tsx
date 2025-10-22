import { HudRadarScan } from "@/registry/sauce/ui/hud-radar-scan"

const blips = [
  { id: "1", angle: 45, distance: 0.6, label: "Contact 1", pulse: true },
  { id: "2", angle: 120, distance: 0.4, label: "Contact 2" },
  { id: "3", angle: 270, distance: 0.8, label: "Contact 3", pulse: true },
]

export default function RadarScanDemo() {
  return (
    <HudRadarScan size={300} blips={blips} scanSpeed={3} rings={4} showLabels />
  )
}
