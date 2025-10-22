"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export interface HudHeatmapProps extends React.HTMLAttributes<HTMLDivElement> {
  data: number[][]
  labels?: { x?: string[]; y?: string[] }
  cellSize?: number
  showValues?: boolean
  corners?: boolean
}

const HudHeatmap = React.forwardRef<HTMLDivElement, HudHeatmapProps>(
  (
    {
      className,
      data,
      labels,
      cellSize = 40,
      showValues = false,
      corners = true,
      ...props
    },
    ref
  ) => {
    const flatData = data.flat()
    const max = Math.max(...flatData)
    const min = Math.min(...flatData)
    const range = max - min || 1

    const getIntensity = (value: number) => {
      return ((value - min) / range) * 100
    }

    return (
      <div ref={ref} className={cn("inline-block", className)} {...props}>
        <div
          className={cn(
            "border-hud-border bg-hud-bg border-2 p-4",
            corners && "hud-corners"
          )}
        >
          {/* Y-axis labels */}
          <div className="flex gap-2">
            {labels?.y && (
              <div className="flex flex-col justify-around">
                {labels.y.map((label, index) => (
                  <div
                    key={index}
                    className="text-hud-text-secondary font-mono text-xs uppercase"
                    style={{ height: cellSize }}
                  >
                    {label}
                  </div>
                ))}
              </div>
            )}

            {/* Heatmap grid */}
            <div className="space-y-1">
              {data.map((row, rowIndex) => (
                <div key={rowIndex} className="flex gap-1">
                  {row.map((value, colIndex) => {
                    const intensity = getIntensity(value)
                    return (
                      <div
                        key={colIndex}
                        className="border-hud-border group relative border"
                        style={{
                          width: cellSize,
                          height: cellSize,
                          backgroundColor: `rgba(255, 255, 255, ${intensity / 100})`,
                        }}
                      >
                        {showValues && (
                          <span className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-black">
                            {value}
                          </span>
                        )}
                        {/* Tooltip on hover */}
                        <div className="bg-hud-bg border-hud-border pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 border-2 px-2 py-1 whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100">
                          <span className="text-hud-text font-mono text-xs">
                            {value}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ))}

              {/* X-axis labels */}
              {labels?.x && (
                <div className="mt-2 flex gap-1">
                  {labels.x.map((label, index) => (
                    <div
                      key={index}
                      className="text-hud-text-secondary text-center font-mono text-xs uppercase"
                      style={{ width: cellSize }}
                    >
                      {label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }
)
HudHeatmap.displayName = "HudHeatmap"

export { HudHeatmap }
