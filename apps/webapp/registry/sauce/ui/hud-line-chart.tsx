"use client"

import * as React from "react"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts"
import { cn } from "@/lib/utils"
import { type HudChartDataPoint, type HudChartSeries, HUD_COLORS } from "@/lib/chart-utils"

interface HudLineChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: HudChartDataPoint[]
  series: HudChartSeries[]
  xAxisKey?: string
  yAxisDomain?: [number, number] | ["auto", "auto"]
  showGrid?: boolean
  showAxes?: boolean
  showTooltip?: boolean
  height?: number
  strokeWidth?: number
  dotSize?: number
  showDots?: boolean
  animated?: boolean
  glowEffect?: boolean
}

const HudLineChart = React.forwardRef<HTMLDivElement, HudLineChartProps>(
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
      dotSize = 4,
      showDots = true,
      animated = true,
      glowEffect = false,
      ...props
    },
    ref,
  ) => {
    return (
      <div ref={ref} className={cn("relative w-full font-mono", className)} style={{ height }} {...props}>
        {/* Corner brackets */}
        <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-foreground/30" />
        <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-foreground/30" />
        <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-foreground/30" />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-foreground/30" />

        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
            {showGrid && (
              <CartesianGrid strokeDasharray="3 3" stroke={HUD_COLORS.grid} strokeOpacity={0.2} vertical={false} />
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
              <Line
                key={s.dataKey}
                type="monotone"
                dataKey={s.dataKey}
                name={s.name || s.dataKey}
                stroke={s.color || HUD_COLORS.primary}
                strokeWidth={s.strokeWidth || strokeWidth}
                strokeDasharray={s.strokeDasharray}
                dot={showDots ? { r: dotSize, fill: s.color || HUD_COLORS.primary } : false}
                activeDot={{ r: dotSize + 2 }}
                isAnimationActive={animated}
                style={glowEffect ? { filter: "drop-shadow(0 0 4px currentColor)" } : undefined}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>

        {/* Scanline effect */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-foreground/[0.02] to-transparent bg-[length:100%_4px] animate-pulse" />
      </div>
    )
  },
)
HudLineChart.displayName = "HudLineChart"

export { HudLineChart }
