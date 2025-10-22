"use client"

import * as React from "react"
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"

import { cn } from "@/lib/utils"

export interface HudDonutChartDataItem {
  name: string
  value: number
  color?: string
  pattern?: "solid" | "striped" | "dotted"
}

export interface HudDonutChartProps
  extends React.HTMLAttributes<HTMLDivElement> {
  data: HudDonutChartDataItem[]
  size?: number
  innerRadius?: number
  outerRadius?: number
  showLegend?: boolean
  showTotal?: boolean
  showTooltip?: boolean
  animated?: boolean
  corners?: boolean
  glow?: boolean
}

const HudDonutChart = React.forwardRef<HTMLDivElement, HudDonutChartProps>(
  (
    {
      className,
      data,
      size = 200,
      innerRadius = 60,
      outerRadius = 80,
      showLegend = true,
      showTotal = true,
      showTooltip = true,
      animated = true,
      corners = true,
      glow = false,
      ...props
    },
    ref
  ) => {
    const total = data.reduce((sum, item) => sum + item.value, 0)

    // Default colors if not provided
    const defaultColors = ["#ff9f43", "#d4a574", "#8b7355"]

    const renderCustomizedLabel = (entry: any) => {
      return `${entry.name}: ${entry.value}`
    }

    return (
      <div ref={ref} className={cn("relative", className)} {...props}>
        <div
          className={cn(
            "bg-hud-bg border-hud-border relative border p-4",
            corners && "hud-corners"
          )}
        >
          <div className="flex items-center gap-4">
            {/* Chart */}
            <div className="relative" style={{ width: size, height: size }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  {showTooltip && (
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--background))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "4px",
                        fontSize: "11px",
                        fontFamily: "monospace",
                      }}
                    />
                  )}
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={innerRadius}
                    outerRadius={outerRadius}
                    paddingAngle={2}
                    dataKey="value"
                    isAnimationActive={animated}
                    style={
                      glow
                        ? { filter: "drop-shadow(0 0 8px currentColor)" }
                        : undefined
                    }
                  >
                    {data.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          entry.color ||
                          defaultColors[index % defaultColors.length]
                        }
                        style={
                          entry.pattern === "striped"
                            ? {
                                fill: `url(#stripes-${index})`,
                              }
                            : undefined
                        }
                      />
                    ))}
                  </Pie>
                  {/* Define stripe patterns */}
                  <defs>
                    {data.map((entry, index) =>
                      entry.pattern === "striped" ? (
                        <pattern
                          key={`stripes-${index}`}
                          id={`stripes-${index}`}
                          patternUnits="userSpaceOnUse"
                          width="8"
                          height="8"
                          patternTransform="rotate(45)"
                        >
                          <rect
                            width="4"
                            height="8"
                            fill={
                              entry.color ||
                              defaultColors[index % defaultColors.length]
                            }
                          />
                          <rect
                            x="4"
                            width="4"
                            height="8"
                            fill="rgba(0,0,0,0.3)"
                          />
                        </pattern>
                      ) : null
                    )}
                  </defs>
                </PieChart>
              </ResponsiveContainer>

              {/* Center total */}
              {showTotal && (
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <div className="font-mono text-2xl font-bold">
                    {total.toLocaleString()}
                  </div>
                  <div className="text-hud-text-secondary font-mono text-[10px] uppercase">
                    Total
                  </div>
                </div>
              )}
            </div>

            {/* Legend */}
            {showLegend && (
              <div className="flex-1 space-y-2">
                {data.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="h-3 w-3 flex-shrink-0 rounded-sm"
                        style={{
                          backgroundColor:
                            item.color ||
                            defaultColors[index % defaultColors.length],
                          backgroundImage:
                            item.pattern === "striped"
                              ? `repeating-linear-gradient(45deg, ${item.color || defaultColors[index % defaultColors.length]}, ${item.color || defaultColors[index % defaultColors.length]} 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)`
                              : undefined,
                        }}
                      />
                      <span className="text-hud-text font-mono text-xs">
                        {item.name}
                      </span>
                    </div>
                    <span className="text-hud-text-secondary font-mono text-xs font-bold">
                      {item.value.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }
)
HudDonutChart.displayName = "HudDonutChart"

export { HudDonutChart }
