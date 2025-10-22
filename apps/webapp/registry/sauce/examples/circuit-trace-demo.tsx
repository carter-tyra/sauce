import { HudCircuitTrace } from "@/registry/sauce/ui/hud-circuit-trace"

const nodes = [
  { id: "1", x: 50, y: 50, size: 5 },
  { id: "2", x: 150, y: 50, size: 8 },
  { id: "3", x: 250, y: 50, size: 5 },
  { id: "4", x: 150, y: 150, size: 8 },
  { id: "5", x: 50, y: 250, size: 5 },
  { id: "6", x: 250, y: 250, size: 5 },
]

const paths = [
  { from: "1", to: "2", animated: true },
  { from: "2", to: "3", animated: true, delay: 0.5 },
  { from: "2", to: "4", animated: true, delay: 1 },
  { from: "4", to: "5", animated: true, delay: 1.5 },
  { from: "4", to: "6", animated: true, delay: 2 },
]

export default function CircuitTraceDemo() {
  return (
    <HudCircuitTrace
      nodes={nodes}
      paths={paths}
      width={300}
      height={300}
      pulseSpeed={2}
    />
  )
}
