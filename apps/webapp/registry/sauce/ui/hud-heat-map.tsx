"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HeatMapCell {
  date: Date
  value: number
  label?: string
}

interface HudHeatMapProps extends React.HTMLAttributes<HTMLDivElement> {
  data: HeatMapCell[]
  columns?: number
  cellSize?: number
  gap?: number
  maxValue?: number
  showTooltip?: boolean
}

export function HudHeatMap({
  className,
  data,
  columns = 7,
  cellSize = 12,
  gap = 2,
  maxValue,
  showTooltip = true,
  ...props
}: HudHeatMapProps) {
  const [hoveredCell, setHoveredCell] = React.useState<HeatMapCell | null>(null)

  const max = maxValue || Math.max(...data.map((cell) => cell.value))

  const getOpacity = (value: number) => {
    if (value === 0) return 0.05
    return 0.2 + (value / max) * 0.8
  }

  const rows = Math.ceil(data.length / columns)

  return (
    <div className={cn("relative inline-block", className)} {...props}>
      <div
        className="grid gap-px"
        style={{
          gridTemplateColumns: `repeat(${columns}, ${cellSize}px)`,
          gap,
        }}
      >
        {data.map((cell, index) => (
          <div
            key={index}
            className="border-foreground/10 hover:border-foreground/40 relative cursor-pointer border transition-all duration-200"
            style={{
              width: cellSize,
              height: cellSize,
              backgroundColor: `rgba(255, 255, 255, ${getOpacity(cell.value)})`,
            }}
            onMouseEnter={() => showTooltip && setHoveredCell(cell)}
            onMouseLeave={() => showTooltip && setHoveredCell(null)}
          />
        ))}
      </div>

      {/* Tooltip */}
      {showTooltip && hoveredCell && (
        <div className="border-foreground/20 bg-background absolute top-full left-0 z-50 mt-2 border px-3 py-2 font-mono text-xs whitespace-nowrap shadow-lg">
          <div className="text-foreground">
            {hoveredCell.label || hoveredCell.date.toLocaleDateString()}
          </div>
          <div className="text-foreground/60">{hoveredCell.value} entries</div>
        </div>
      )}
    </div>
  )
}
