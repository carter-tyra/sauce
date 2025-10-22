"use client"

import * as React from "react"
import {
  Area,
  AreaChart,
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

interface HudAreaChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: HudChartDataPoint[]
  series: HudChartSeries[]
  xAxisKey?: string
  yAxisDomain?: [number, number] | ["auto", "auto"]
  showGrid?: boolean
  showAxes?: boolean
  showTooltip?: boolean
  height?: number
  strokeWidth?: number
  fillOpacity?: number
  animated?: boolean
  glowEffect?: boolean
  stacked?: boolean
}

const HudAreaChart = React.forwardRef<HTMLDivElement, HudAreaChartProps>(
  (
    {
      className,
      data,
      series,
      xAxisKey = "date",
      yAxisDomain = ["auto", "auto"],
      showGrid = true,
      showAxes = true,
      showTooltip = true,
      height = 300,
      strokeWidth = 2,
      fillOpacity = 0.2,
      animated = true,
      glowEffect = false,
      stacked = false,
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
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
          >
            {showGrid && (
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={HUD_COLORS.grid}
                strokeOpacity={0.2}
                vertical={false}
              />
            )}
            {showAxes && (
              <>
                <XAxis
                  dataKey={xAxisKey}
                  stroke={HUD_COLORS.secondary}
                  strokeOpacity={0.5}
                  tick={{ fill: HUD_COLORS.secondary, fontSize: 10 }}
                  tickLine={false}
                />
                <YAxis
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
              <Area
                key={s.dataKey}
                type="monotone"
                dataKey={s.dataKey}
                name={s.name || s.dataKey}
                stroke={s.color || HUD_COLORS.primary}
                fill={s.fill || s.color || HUD_COLORS.primary}
                strokeWidth={s.strokeWidth || strokeWidth}
                fillOpacity={s.opacity || fillOpacity}
                isAnimationActive={animated}
                stackId={stacked ? "stack" : undefined}
                style={
                  glowEffect
                    ? { filter: "drop-shadow(0 0 4px currentColor)" }
                    : undefined
                }
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>

        {/* Scanline effect */}
        <div className="via-foreground/[0.02] pointer-events-none absolute inset-0 animate-pulse bg-gradient-to-b from-transparent to-transparent bg-[length:100%_4px]" />
      </div>
    )
  }
)
HudAreaChart.displayName = "HudAreaChart"

export { HudAreaChart }
