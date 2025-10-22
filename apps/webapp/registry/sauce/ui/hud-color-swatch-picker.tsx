"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

export interface ColorSwatch {
  value: string
  label?: string
}

export interface HudColorSwatchPickerProps {
  colors: (string | ColorSwatch)[]
  value?: string
  onValueChange?: (value: string) => void
  size?: "sm" | "md" | "lg"
  columns?: number
  showLabels?: boolean
  className?: string
}

export function HudColorSwatchPicker({
  colors,
  value,
  onValueChange,
  size = "md",
  columns = 8,
  showLabels = false,
  className,
}: HudColorSwatchPickerProps) {
  const normalizedColors: ColorSwatch[] = colors.map((color) =>
    typeof color === "string" ? { value: color } : color
  )

  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
  }

  const getBrightness = (hex: string) => {
    const rgb = parseInt(hex.replace("#", ""), 16)
    const r = (rgb >> 16) & 0xff
    const g = (rgb >> 8) & 0xff
    const b = (rgb >> 0) & 0xff
    return (r * 299 + g * 587 + b * 114) / 1000
  }

  return (
    <div className={cn("w-full", className)}>
      <div
        className="grid gap-2"
        style={{
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        }}
      >
        {normalizedColors.map((color, index) => {
          const isSelected = value === color.value
          const isDark = getBrightness(color.value) < 128

          return (
            <div key={index} className="flex flex-col items-center gap-1">
              <button
                type="button"
                onClick={() => onValueChange?.(color.value)}
                className={cn(
                  "relative rounded border-2 transition-all hover:scale-110",
                  sizeClasses[size],
                  isSelected
                    ? "border-foreground shadow-[0_0_10px_rgba(255,255,255,0.3)]"
                    : "border-foreground/20 hover:border-foreground/40"
                )}
                style={{ backgroundColor: color.value }}
                title={color.label || color.value}
              >
                {isSelected && (
                  <Check
                    className={cn(
                      "absolute inset-0 m-auto h-4 w-4",
                      isDark ? "text-white" : "text-black"
                    )}
                  />
                )}
              </button>
              {showLabels && color.label && (
                <span className="text-foreground/60 font-mono text-[10px]">
                  {color.label}
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
