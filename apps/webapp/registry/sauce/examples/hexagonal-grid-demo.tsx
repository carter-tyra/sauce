"use client"

import { useState } from "react"
import { Activity, Cpu, Database, Gauge, Server, Wifi } from "lucide-react"

import { HudHexagonalGrid } from "@/registry/sauce/ui/hud-hexagonal-grid"

export default function HexagonalGridDemo() {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const cells = [
    { id: "1", content: <Cpu className="h-6 w-6" /> },
    { id: "2", content: <Server className="h-6 w-6" /> },
    { id: "3", content: <Database className="h-6 w-6" /> },
    { id: "4", content: <Wifi className="h-6 w-6" /> },
    { id: "5", content: <Activity className="h-6 w-6" /> },
    { id: "6", content: <Gauge className="h-6 w-6" /> },
    { id: "7", content: <div className="font-mono text-xs">A7</div> },
    { id: "8", content: <div className="font-mono text-xs">B8</div> },
    {
      id: "9",
      content: <div className="font-mono text-xs">C9</div>,
      disabled: true,
    },
    { id: "10", content: <div className="font-mono text-xs">D10</div> },
    { id: "11", content: <div className="font-mono text-xs">E11</div> },
    { id: "12", content: <div className="font-mono text-xs">F12</div> },
  ]

  return (
    <div className="flex flex-col items-center gap-4">
      <HudHexagonalGrid
        cells={cells}
        columns={6}
        hexSize={50}
        gap={6}
        onCellClick={(id) => setSelectedId(id)}
      />
      {selectedId && (
        <div className="text-muted-foreground font-mono text-sm">
          Selected: <span className="text-foreground">{selectedId}</span>
        </div>
      )}
    </div>
  )
}
