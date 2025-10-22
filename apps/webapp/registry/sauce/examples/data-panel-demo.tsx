"use client"

import { HudDataPanel } from "@/registry/sauce/ui/hud-data-panel"

const fields = [
  { label: "CPU", value: "45%", status: "normal" as const },
  {
    label: "Memory",
    value: "2.4 GB",
    unit: "of 8 GB",
    status: "normal" as const,
  },
  {
    label: "Disk",
    value: "156 GB",
    unit: "of 512 GB",
    status: "warning" as const,
  },
  { label: "Network", value: "1.2 Mbps", status: "normal" as const },
  { label: "Temperature", value: "72°F", status: "critical" as const },
  { label: "Uptime", value: "15d 4h", status: "success" as const },
]

export default function DataPanelDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudDataPanel title="System Status" fields={fields} columns={2} />
      <HudDataPanel fields={fields.slice(0, 3)} columns={3} compact />
    </div>
  )
}
