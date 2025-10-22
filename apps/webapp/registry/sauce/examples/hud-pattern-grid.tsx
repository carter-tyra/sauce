"use client"

import { useState } from "react"

import { HudPatternGrid } from "@/registry/sauce/ui/hud-pattern"

export default function HudPatternGridDemo() {
  const [selectedId, setSelectedId] = useState<string>()

  const patterns = [
    {
      variant: "wireframe-sphere" as const,
      id: "P-001",
      color: "cyan" as const,
    },
    {
      variant: "wireframe-torus" as const,
      id: "P-002",
      color: "green" as const,
    },
    { variant: "checkered-wave" as const, id: "P-003", color: "red" as const },
    {
      variant: "spiral-vortex" as const,
      id: "P-004",
      color: "yellow" as const,
    },
    { variant: "grid-cube" as const, id: "P-005", color: "white" as const },
    { variant: "radial-circles" as const, id: "P-006", color: "cyan" as const },
  ]

  return (
    <HudPatternGrid
      patterns={patterns}
      columns={3}
      size="md"
      glow
      animated
      selectable
      selectedId={selectedId}
      onSelect={setSelectedId}
    />
  )
}
