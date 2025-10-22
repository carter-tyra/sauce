"use client"

import { useState } from "react"

import { HudColorSwatchPicker } from "@/registry/sauce/ui/hud-color-swatch-picker"

const colors = [
  "#ff0000",
  "#00ff00",
  "#0000ff",
  "#ffff00",
  "#ff00ff",
  "#00ffff",
  "#ff8800",
  "#8800ff",
]

export default function ColorSwatchPickerDemo() {
  const [color, setColor] = useState("#ff0000")

  return (
    <div className="flex flex-col gap-4">
      <HudColorSwatchPicker
        colors={colors}
        value={color}
        onValueChange={setColor}
        size="md"
        columns={4}
      />
      <div className="flex items-center gap-2">
        <span className="font-mono text-sm">Selected:</span>
        <div
          className="h-8 w-8 rounded border"
          style={{ backgroundColor: color }}
        />
      </div>
    </div>
  )
}
