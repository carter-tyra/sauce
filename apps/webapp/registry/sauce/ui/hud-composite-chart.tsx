"use client"

import * as React from "react"
import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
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

interface HudCompositeChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: HudChartDataPoint[]
  lines?: HudChartSeries[]
  bars?: HudChartSeries[]
  areas?: HudChartSeries[]
  xAxisKey?: string
  yAxisDomain?: [number, number] | ["auto", "auto"]
  showGrid?: boolean
  showAxes?: boolean
  showTooltip?: boolean
  showLegend?: boolean
  height?: number
  animated?: boolean
  glowEffect?: boolean
}

const HudCompositeChart = React.forwardRef<
  HTMLDivElement,
  HudCompositeChartProps
>(
  (
    {
      className,
      data,
      lines = [],
      bars = [],
      areas = [],
      xAxisKey = "date",
      yAxisDomain = ["auto", "auto"],
      showGrid = true,
      showAxes = true,
      showTooltip = true,
      showLegend = false,
      height = 300,
      animated = true,
      glowEffect = false,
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
        <div className="border-foreground/30 absolute top-0 left-0 z-10 h-3 w-3 border-t border-l" />
        <div className="border-foreground/30 absolute top-0 right-0 z-10 h-3 w-3 border-t border-r" />
        <div className="border-foreground/30 absolute bottom-0 left-0 z-10 h-3 w-3 border-b border-l" />
        <div className="border-foreground/30 absolute right-0 bottom-0 z-10 h-3 w-3 border-r border-b" />

        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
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
            {showLegend && (
              <Legend
                wrapperStyle={{
                  fontSize: "10px",
                  fontFamily: "monospace",
                }}
              />
            )}
            {areas.map((s) => (
              <Area
                key={s.dataKey}
                type="monotone"
                dataKey={s.dataKey}
                name={s.name || s.dataKey}
                stroke={s.color || HUD_COLORS.primary}
                fill={s.fill || s.color || HUD_COLORS.primary}
                strokeWidth={s.strokeWidth || 2}
                fillOpacity={s.opacity || 0.2}
                isAnimationActive={animated}
                style={
                  glowEffect
                    ? { filter: "drop-shadow(0 0 4px currentColor)" }
                    : undefined
                }
              />
            ))}
            {bars.map((s) => (
              <Bar
                key={s.dataKey}
                dataKey={s.dataKey}
                name={s.name || s.dataKey}
                fill={s.fill || s.color || HUD_COLORS.primary}
                opacity={s.opacity || 0.8}
                isAnimationActive={animated}
                style={
                  glowEffect
                    ? { filter: "drop-shadow(0 0 4px currentColor)" }
                    : undefined
                }
              />
            ))}
            {lines.map((s) => (
              <Line
                key={s.dataKey}
                type="monotone"
                dataKey={s.dataKey}
                name={s.name || s.dataKey}
                stroke={s.color || HUD_COLORS.primary}
                strokeWidth={s.strokeWidth || 2}
                strokeDasharray={s.strokeDasharray}
                dot={false}
                isAnimationActive={animated}
                style={
                  glowEffect
                    ? { filter: "drop-shadow(0 0 4px currentColor)" }
                    : undefined
                }
              />
            ))}
          </ComposedChart>
        </ResponsiveContainer>

        {/* Scanline effect */}
        <div className="via-foreground/[0.02] pointer-events-none absolute inset-0 animate-pulse bg-gradient-to-b from-transparent to-transparent bg-[length:100%_4px]" />
      </div>
    )
  }
)
HudCompositeChart.displayName = "HudCompositeChart"

export { HudCompositeChart }
