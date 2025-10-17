"use client"

import * as React from "react"
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from "recharts"
import { cn } from "@/lib/utils"
import { type HudChartDataPoint, type HudChartSeries, HUD_COLORS } from "@/lib/chart-utils"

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
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={cn("relative w-full font-mono flex items-center justify-center", className)}
        style={{ height: size }}
        {...props}
      >
        {/* Corner brackets */}
        <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-foreground/30" />
        <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-foreground/30" />
        <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-foreground/30" />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-foreground/30" />

        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data}>
            {showGrid && <PolarGrid stroke={HUD_COLORS.grid} strokeOpacity={0.3} />}
            {showAxes && (
              <>
                <PolarAngleAxis dataKey={angleKey} tick={{ fill: HUD_COLORS.secondary, fontSize: 10 }} />
                <PolarRadiusAxis angle={90} tick={{ fill: HUD_COLORS.secondary, fontSize: 10 }} />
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
                style={glowEffect ? { filter: "drop-shadow(0 0 4px currentColor)" } : undefined}
              />
            ))}
          </RadarChart>
        </ResponsiveContainer>

        {/* Crosshair overlay */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="w-full h-px bg-foreground/10" />
          <div className="absolute w-px h-full bg-foreground/10" />
        </div>

        {/* Scanline effect */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-foreground/[0.02] to-transparent bg-[length:100%_4px]" />
      </div>
    )
  },
)
HudRadarChart.displayName = "HudRadarChart"

export { HudRadarChart }
