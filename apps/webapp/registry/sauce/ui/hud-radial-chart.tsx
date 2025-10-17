"use client"

import * as React from "react"
import { RadialBar, RadialBarChart, PolarAngleAxis, ResponsiveContainer, Tooltip } from "recharts"
import { cn } from "@/lib/utils"
import { type HudChartDataPoint, HUD_COLORS } from "@/lib/chart-utils"

interface HudRadialChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: HudChartDataPoint[]
  dataKey: string
  nameKey?: string
  showTooltip?: boolean
  size?: number
  innerRadius?: number
  outerRadius?: number
  startAngle?: number
  endAngle?: number
  animated?: boolean
  glowEffect?: boolean
  showValue?: boolean
}

const HudRadialChart = React.forwardRef<HTMLDivElement, HudRadialChartProps>(
  (
    {
      className,
      data,
      dataKey,
      nameKey = "name",
      showTooltip = true,
      size = 300,
      innerRadius = 60,
      outerRadius = 120,
      startAngle = 90,
      endAngle = -270,
      animated = true,
      glowEffect = false,
      showValue = true,
      ...props
    },
    ref,
  ) => {
    const totalValue = data.reduce((sum, item) => sum + (Number(item[dataKey]) || 0), 0)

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
          <RadialBarChart
            data={data}
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            startAngle={startAngle}
            endAngle={endAngle}
          >
            <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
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
            <RadialBar
              dataKey={dataKey}
              cornerRadius={2}
              fill={HUD_COLORS.primary}
              isAnimationActive={animated}
              style={glowEffect ? { filter: "drop-shadow(0 0 4px currentColor)" } : undefined}
            />
          </RadialBarChart>
        </ResponsiveContainer>

        {/* Center value display */}
        {showValue && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-3xl font-bold">{totalValue}</div>
              <div className="text-xs text-muted-foreground uppercase">Total</div>
            </div>
          </div>
        )}

        {/* Scanline effect */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-foreground/[0.02] to-transparent bg-[length:100%_4px]" />
      </div>
    )
  },
)
HudRadialChart.displayName = "HudRadialChart"

export { HudRadialChart }
