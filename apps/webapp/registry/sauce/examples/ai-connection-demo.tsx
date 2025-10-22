import { Connection } from "@/registry/sauce/ui/hud-ai-connection"

export default function AiConnectionDemo() {
  return (
    <svg width="400" height="200">
      <Connection
        id="conn-1"
        fromX={50}
        fromY={100}
        toX={350}
        toY={100}
        fromPosition="right"
        toPosition="left"
      />
    </svg>
  )
}
