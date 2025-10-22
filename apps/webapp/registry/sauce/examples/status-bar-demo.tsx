import { Battery, Clock, Wifi } from "lucide-react"

import { HudStatusBar } from "@/registry/sauce/ui/hud-status-bar"

const items = [
  {
    label: "Connection",
    value: "Online",
    status: "success" as const,
    icon: <Wifi className="h-3 w-3" />,
  },
  {
    label: "Battery",
    value: "85%",
    status: "normal" as const,
    icon: <Battery className="h-3 w-3" />,
  },
  { label: "CPU", value: "45%", status: "warning" as const },
  { label: "Memory", value: "2.4 GB", status: "normal" as const },
  { label: "Time", value: "12:34 PM", icon: <Clock className="h-3 w-3" /> },
]

export default function StatusBarDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudStatusBar items={items} position="top" />
      <HudStatusBar items={items.slice(0, 3)} position="bottom" />
    </div>
  )
}
