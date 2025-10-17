"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface HudColorPickerProps {
  value?: string
  onValueChange?: (value: string) => void
  disabled?: boolean
  className?: string
}

const monochromeShades = [
  { name: "Black", value: "#000000" },
  { name: "Gray 950", value: "#0a0a0a" },
  { name: "Gray 900", value: "#171717" },
  { name: "Gray 850", value: "#262626" },
  { name: "Gray 800", value: "#404040" },
  { name: "Gray 700", value: "#525252" },
  { name: "Gray 600", value: "#737373" },
  { name: "Gray 500", value: "#a3a3a3" },
  { name: "Gray 400", value: "#d4d4d4" },
  { name: "Gray 300", value: "#e5e5e5" },
  { name: "Gray 200", value: "#f5f5f5" },
  { name: "White", value: "#ffffff" },
]

const HudColorPicker = React.forwardRef<HTMLDivElement, HudColorPickerProps>(
  ({ value = "#ffffff", onValueChange, disabled, className }, ref) => {
    const selectedShade = monochromeShades.find((shade) => shade.value === value) || monochromeShades[11]

    return (
      <div ref={ref} className={cn("font-mono space-y-3", className)}>
        <div className="flex items-center gap-3 p-3 bg-black/50 border-2 border-white/20 hud-corners">
          <div className="w-12 h-12 border-2 border-white/30 flex-shrink-0" style={{ backgroundColor: value }} />
          <div className="flex-1">
            <div className="text-sm font-bold text-white">{selectedShade.name}</div>
            <div className="text-xs text-white/60 font-mono">{value.toUpperCase()}</div>
          </div>
        </div>

        <div
          className={cn(
            "grid grid-cols-6 gap-2 p-3 bg-black/50 border-2 border-white/20 hud-corners",
            disabled && "opacity-50 pointer-events-none",
          )}
        >
          {monochromeShades.map((shade) => (
            <button
              key={shade.value}
              onClick={() => onValueChange?.(shade.value)}
              disabled={disabled}
              className={cn(
                "aspect-square border-2 transition-all duration-200",
                "hover:scale-110 hover:border-white/60",
                value === shade.value ? "border-white scale-110" : "border-white/30",
              )}
              style={{ backgroundColor: shade.value }}
              title={shade.name}
            />
          ))}
        </div>

        <div className="text-xs text-white/60 text-center">Monochromatic palette for HUD aesthetic</div>
      </div>
    )
  },
)
HudColorPicker.displayName = "HudColorPicker"

export { HudColorPicker }
