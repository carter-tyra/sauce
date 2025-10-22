"use client"

import { HudGauge } from "@/registry/sauce/ui/hud-gauge"

export default function GaugeDemo() {
  return (
    <div className="flex flex-wrap gap-8">
      <HudGauge value={45} label="CPU Usage" showValue size="sm" />
      <HudGauge value={72} max={100} label="Memory" showValue size="md" />
      <HudGauge
        value={135}
        max={200}
        label="Bandwidth"
        showValue
        glow
        size="lg"
      />
    </div>
  )
}
