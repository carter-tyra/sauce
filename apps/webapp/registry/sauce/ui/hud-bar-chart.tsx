"use client"

import * as React from "react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import {
  HUD_COLORS,
  type HudChartDataPoint,
  type HudChartSeries,
} from "@/lib/chart-utils"
import { cn } from "@/lib/utils"

interface HudBarChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: HudChartDataPoint[]
  series: HudChartSeries[]
  xAxisKey?: string
  yAxisDomain?: [number, number] | ["auto", "auto"]
  showGrid?: boolean
  showAxes?: boolean
  showTooltip?: boolean
  height?: number
  barSize?: number
  barGap?: number
  animated?: boolean
  glowEffect?: boolean
  orientation?: "vertical" | "horizontal"
}

const HudBarChart = React.forwardRef<HTMLDivElement, HudBarChartProps>(
  (
    {
      className,
      data,
      series,
      xAxisKey = "category",
      yAxisDomain = ["auto", "auto"],
      showGrid = true,
      showAxes = true,
      showTooltip = true,
      height = 300,
      barSize = 20,
      barGap = 4,
      animated = true,
      glowEffect = false,
      orientation = "vertical",
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn("relative w-full font-mono", className)}
        style={{ height }}
        {...props}
      >
        {/* Corner brackets */}
        <div className="border-foreground/30 absolute top-0 left-0 h-3 w-3 border-t border-l" />
        <div className="border-foreground/30 absolute top-0 right-0 h-3 w-3 border-t border-r" />
        <div className="border-foreground/30 absolute bottom-0 left-0 h-3 w-3 border-b border-l" />
        <div className="border-foreground/30 absolute right-0 bottom-0 h-3 w-3 border-r border-b" />

        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
            layout={orientation === "horizontal" ? "horizontal" : "vertical"}
            barGap={barGap}
          >
            {showGrid && (
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={HUD_COLORS.grid}
                strokeOpacity={0.2}
                horizontal={orientation === "vertical"}
                vertical={orientation === "horizontal"}
              />
            )}
            {showAxes && (
              <>
                <XAxis
                  dataKey={orientation === "vertical" ? xAxisKey : undefined}
                  type={orientation === "vertical" ? "category" : "number"}
                  stroke={HUD_COLORS.secondary}
                  strokeOpacity={0.5}
                  tick={{ fill: HUD_COLORS.secondary, fontSize: 10 }}
                  tickLine={false}
                />
                <YAxis
                  dataKey={orientation === "horizontal" ? xAxisKey : undefined}
                  type={orientation === "horizontal" ? "category" : "number"}
                  domain={yAxisDomain}
                  stroke={HUD_COLORS.secondary}
                  strokeOpacity={0.5}
                  tick={{ fill: HUD_COLORS.secondary, fontSize: 10 }}
                  tickLine={false}
                  width={40}
                />
              </>
            )}
            {showTooltip && (
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--background))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "4px",
                  fontSize: "11px",
                  fontFamily: "monospace",
                }}
                labelStyle={{ color: HUD_COLORS.primary }}
              />
            )}
            {series.map((s, index) => (
              <Bar
                key={s.dataKey}
                dataKey={s.dataKey}
                name={s.name || s.dataKey}
                fill={s.fill || s.color || HUD_COLORS.primary}
                opacity={s.opacity || 0.8}
                maxBarSize={barSize}
                isAnimationActive={animated}
                style={
                  glowEffect
                    ? { filter: "drop-shadow(0 0 4px currentColor)" }
                    : undefined
                }
              />
            ))}
          </BarChart>
        </ResponsiveContainer>

        {/* Scanline effect */}
        <div className="via-foreground/[0.02] pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-transparent bg-[length:100%_4px]" />
      </div>
    )
  }
)
HudBarChart.displayName = "HudBarChart"

export { HudBarChart }
