"use client"

import { useState } from "react"

import { HudColorPicker } from "@/registry/sauce/ui/hud-color-picker"

export default function ColorPickerDemo() {
  const [color, setColor] = useState("#ff0000")

  return (
    <div className="flex flex-col gap-4">
      <HudColorPicker value={color} onValueChange={setColor} />
      <div className="flex items-center gap-2">
        <span className="font-mono text-sm">Selected color:</span>
        <div
          className="h-8 w-8 rounded border"
          style={{ backgroundColor: color }}
        />
        <span className="font-mono text-sm">{color}</span>
      </div>
    </div>
  )
}
