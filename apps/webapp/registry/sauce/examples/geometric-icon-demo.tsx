"use client"

import { HudGeometricIcon } from "@/registry/sauce/ui/hud-geometric-icon"

export default function GeometricIconDemo() {
  return (
    <div className="grid grid-cols-4 gap-4">
      <HudGeometricIcon
        variant="cube-isometric"
        size="lg"
        color="cyan"
        animated
      />
      <HudGeometricIcon
        variant="sphere-gradient"
        size="lg"
        color="green"
        glow="medium"
      />
      <HudGeometricIcon
        variant="wireframe-cube"
        size="lg"
        color="red"
        animated
      />
      <HudGeometricIcon variant="concentric-circles" size="lg" color="yellow" />
      <HudGeometricIcon
        variant="triangle-nested"
        size="lg"
        color="purple"
        animated
      />
      <HudGeometricIcon
        variant="flower-of-life"
        size="lg"
        color="white"
        glow="subtle"
      />
      <HudGeometricIcon
        variant="atomic-structure"
        size="lg"
        color="cyan"
        animated
      />
      <HudGeometricIcon variant="infinity-loop" size="lg" color="green" />
    </div>
  )
}
