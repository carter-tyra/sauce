"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudGridProps extends React.HTMLAttributes<HTMLDivElement> {
  rows?: number
  cols?: number
  cellSize?: number
  showCoordinates?: boolean
}

const HudGrid = React.forwardRef<HTMLDivElement, HudGridProps>(
  (
    {
      className,
      rows = 10,
      cols = 10,
      cellSize = 40,
      showCoordinates = false,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn("relative overflow-hidden", className)}
        style={{
          width: cols * cellSize,
          height: rows * cellSize,
        }}
        {...props}
      >
        <svg
          width={cols * cellSize}
          height={rows * cellSize}
          className="absolute inset-0"
        >
          {/* Vertical lines */}
          {Array.from({ length: cols + 1 }).map((_, i) => (
            <line
              key={`v-${i}`}
              x1={i * cellSize}
              y1={0}
              x2={i * cellSize}
              y2={rows * cellSize}
              stroke="currentColor"
              strokeWidth="1"
              className="text-hud-grid"
              opacity={i % 5 === 0 ? 0.5 : 0.2}
            />
          ))}

          {/* Horizontal lines */}
          {Array.from({ length: rows + 1 }).map((_, i) => (
            <line
              key={`h-${i}`}
              x1={0}
              y1={i * cellSize}
              x2={cols * cellSize}
              y2={i * cellSize}
              stroke="currentColor"
              strokeWidth="1"
              className="text-hud-grid"
              opacity={i % 5 === 0 ? 0.5 : 0.2}
            />
          ))}

          {/* Coordinate labels */}
          {showCoordinates &&
            Array.from({ length: cols + 1 }).map((_, i) => {
              if (i % 5 === 0) {
                return (
                  <text
                    key={`coord-x-${i}`}
                    x={i * cellSize}
                    y={12}
                    className="fill-muted-foreground font-mono text-[8px]"
                    textAnchor="middle"
                  >
                    {i}
                  </text>
                )
              }
              return null
            })}

          {showCoordinates &&
            Array.from({ length: rows + 1 }).map((_, i) => {
              if (i % 5 === 0) {
                return (
                  <text
                    key={`coord-y-${i}`}
                    x={8}
                    y={i * cellSize + 4}
                    className="fill-muted-foreground font-mono text-[8px]"
                  >
                    {i}
                  </text>
                )
              }
              return null
            })}
        </svg>
      </div>
    )
  }
)
HudGrid.displayName = "HudGrid"

export { HudGrid }
