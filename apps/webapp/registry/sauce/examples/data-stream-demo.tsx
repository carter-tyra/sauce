import { HudDataStream } from "@/registry/sauce/ui/hud-data-stream"

const items = [
  {
    id: "1",
    label: "BTC/USD",
    value: "$45,231.00",
    trend: "up" as const,
    change: 2.5,
  },
  {
    id: "2",
    label: "ETH/USD",
    value: "$2,350.00",
    trend: "up" as const,
    change: 1.8,
  },
  {
    id: "3",
    label: "SOL/USD",
    value: "$98.45",
    trend: "down" as const,
    change: -0.5,
  },
  { id: "4", label: "ADA/USD", value: "$0.52", trend: "neutral" as const },
  {
    id: "5",
    label: "DOT/USD",
    value: "$7.23",
    trend: "up" as const,
    change: 3.2,
  },
]

export default function DataStreamDemo() {
  return (
    <HudDataStream items={items} speed={30} pauseOnHover direction="left" />
  )
}
