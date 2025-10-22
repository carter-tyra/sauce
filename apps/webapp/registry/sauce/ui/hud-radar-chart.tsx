"use client"

import * as React from "react"
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts"

import {
  HUD_COLORS,
  type HudChartDataPoint,
  type HudChartSeries,
} from "@/lib/chart-utils"
import { cn } from "@/lib/utils"

interface HudRadarChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: HudChartDataPoint[]
  series: HudChartSeries[]
  angleKey?: string
  showGrid?: boolean
  showAxes?: boolean
  showTooltip?: boolean
  size?: number
  strokeWidth?: number
  fillOpacity?: number
  animated?: boolean
  glowEffect?: boolean
}

const HudRadarChart = React.forwardRef<HTMLDivElement, HudRadarChartProps>(
  (
    {
      className,
      data,
      series,
      angleKey = "category",
      showGrid = true,
      showAxes = true,
      showTooltip = true,
      size = 300,
      strokeWidth = 2,
      fillOpacity = 0.2,
      animated = true,
      glowEffect = false,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative flex w-full items-center justify-center font-mono",
          className
        )}
        style={{ height: size }}
        {...props}
      >
        {/* Corner brackets */}
        <div className="border-foreground/30 absolute top-0 left-0 h-3 w-3 border-t border-l" />
        <div className="border-foreground/30 absolute top-0 right-0 h-3 w-3 border-t border-r" />
        <div className="border-foreground/30 absolute bottom-0 left-0 h-3 w-3 border-b border-l" />
        <div className="border-foreground/30 absolute right-0 bottom-0 h-3 w-3 border-r border-b" />

        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data}>
            {showGrid && (
              <PolarGrid stroke={HUD_COLORS.grid} strokeOpacity={0.3} />
            )}
            {showAxes && (
              <>
                <PolarAngleAxis
                  dataKey={angleKey}
                  tick={{ fill: HUD_COLORS.secondary, fontSize: 10 }}
                />
                <PolarRadiusAxis
                  angle={90}
                  tick={{ fill: HUD_COLORS.secondary, fontSize: 10 }}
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
              <Radar
                key={s.dataKey}
                dataKey={s.dataKey}
                name={s.name || s.dataKey}
                stroke={s.color || HUD_COLORS.primary}
                fill={s.fill || s.color || HUD_COLORS.primary}
                strokeWidth={s.strokeWidth || strokeWidth}
                fillOpacity={s.opacity || fillOpacity}
                isAnimationActive={animated}
                style={
                  glowEffect
                    ? { filter: "drop-shadow(0 0 4px currentColor)" }
                    : undefined
                }
              />
            ))}
          </RadarChart>
        </ResponsiveContainer>

        {/* Crosshair overlay */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="bg-foreground/10 h-px w-full" />
          <div className="bg-foreground/10 absolute h-full w-px" />
        </div>

        {/* Scanline effect */}
        <div className="via-foreground/[0.02] pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-transparent bg-[length:100%_4px]" />
      </div>
    )
  }
)
HudRadarChart.displayName = "HudRadarChart"

export { HudRadarChart }
