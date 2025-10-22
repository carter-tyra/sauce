import { Pause, Play, RotateCcw, Square } from "lucide-react"

import { HudCommandPanel } from "@/registry/sauce/ui/hud-command-panel"

const commands = [
  {
    id: "start",
    label: "Start",
    icon: <Play className="h-4 w-4" />,
    description: "Start the process",
  },
  {
    id: "stop",
    label: "Stop",
    icon: <Square className="h-4 w-4" />,
    variant: "destructive" as const,
  },
  {
    id: "pause",
    label: "Pause",
    icon: <Pause className="h-4 w-4" />,
  },
  {
    id: "restart",
    label: "Restart",
    icon: <RotateCcw className="h-4 w-4" />,
    variant: "warning" as const,
  },
]

export default function CommandPanelDemo() {
  return (
    <HudCommandPanel
      title="System Controls"
      commands={commands}
      onCommand={(id) => console.log("Command:", id)}
      columns={2}
    />
  )
}
