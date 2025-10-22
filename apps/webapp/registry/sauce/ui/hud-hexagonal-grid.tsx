"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HexCell {
  id: string
  content?: React.ReactNode
  disabled?: boolean
}

interface HudHexagonalGridProps extends React.HTMLAttributes<HTMLDivElement> {
  cells: HexCell[]
  columns?: number
  hexSize?: number
  gap?: number
  onCellClick?: (id: string) => void
}

export function HudHexagonalGrid({
  className,
  cells,
  columns = 6,
  hexSize = 60,
  gap = 4,
  onCellClick,
  ...props
}: HudHexagonalGridProps) {
  const hexWidth = hexSize * 2
  const hexHeight = hexSize * Math.sqrt(3)
  const vertSpacing = (hexHeight + gap) * 0.75

  const getHexPosition = (index: number) => {
    const row = Math.floor(index / columns)
    const col = index % columns
    const offsetX = row % 2 === 1 ? (hexWidth + gap) / 2 : 0

    return {
      x: col * (hexWidth + gap) + offsetX,
      y: row * vertSpacing,
    }
  }

  const createHexPath = (size: number) => {
    const angle = Math.PI / 3
    const points = Array.from({ length: 6 }, (_, i) => {
      const x = size * Math.cos(angle * i)
      const y = size * Math.sin(angle * i)
      return `${x},${y}`
    }).join(" ")
    return points
  }

  const rows = Math.ceil(cells.length / columns)
  const containerWidth = columns * (hexWidth + gap)
  const containerHeight = rows * vertSpacing + hexHeight * 0.25

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{
        width: containerWidth,
        height: containerHeight,
      }}
      {...props}
    >
      <svg
        className="h-full w-full"
        viewBox={`0 0 ${containerWidth} ${containerHeight}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        {cells.map((cell, index) => {
          const pos = getHexPosition(index)

          return (
            <g
              key={cell.id}
              transform={`translate(${pos.x + hexSize}, ${pos.y + hexSize})`}
              className={cn(
                "transition-all duration-200",
                !cell.disabled && "cursor-pointer hover:opacity-100",
                cell.disabled && "opacity-30"
              )}
              onClick={() => !cell.disabled && onCellClick?.(cell.id)}
            >
              {/* Background hexagon */}
              <polygon
                points={createHexPath(hexSize)}
                fill="currentColor"
                fillOpacity="0.05"
                stroke="currentColor"
                strokeWidth="1"
                strokeOpacity="0.3"
                className="hover:fill-opacity-10 hover:stroke-opacity-60 transition-all duration-200"
              />

              {/* Content */}
              {cell.content && (
                <foreignObject
                  x={-hexSize * 0.6}
                  y={-hexSize * 0.5}
                  width={hexSize * 1.2}
                  height={hexSize}
                >
                  <div className="text-foreground flex h-full items-center justify-center">
                    {cell.content}
                  </div>
                </foreignObject>
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}
