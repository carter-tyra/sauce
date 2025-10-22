"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudSpectrumAnalyzerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  bars?: number
  height?: number
  speed?: number
  mode?: "bars" | "line" | "circular"
}

export function HudSpectrumAnalyzer({
  className,
  bars = 32,
  height = 200,
  speed = 50,
  mode = "bars",
  ...props
}: HudSpectrumAnalyzerProps) {
  const [values, setValues] = React.useState<number[]>(Array(bars).fill(0))

  React.useEffect(() => {
    const interval = setInterval(() => {
      setValues((prev) =>
        prev.map((val, i) => {
          const target = Math.random() * 100
          return val + (target - val) * 0.3
        })
      )
    }, speed)

    return () => clearInterval(interval)
  }, [bars, speed])

  if (mode === "circular") {
    return (
      <div
        className={cn(
          "relative inline-flex items-center justify-center",
          className
        )}
        style={{ width: height, height }}
        {...props}
      >
        <svg
          className="h-full w-full -rotate-90"
          width={height}
          height={height}
        >
          {values.map((value, index) => {
            const angle = (index / bars) * 360
            const radius = height / 2 - 20
            const barHeight = (value / 100) * 40
            const innerRadius = radius - 40
            const outerRadius = innerRadius + barHeight

            const startAngle = ((angle - 180 / bars) * Math.PI) / 180
            const endAngle = ((angle + 180 / bars) * Math.PI) / 180

            const x1 = height / 2 + innerRadius * Math.cos(startAngle)
            const y1 = height / 2 + innerRadius * Math.sin(startAngle)
            const x2 = height / 2 + outerRadius * Math.cos(startAngle)
            const y2 = height / 2 + outerRadius * Math.sin(startAngle)
            const x3 = height / 2 + outerRadius * Math.cos(endAngle)
            const y3 = height / 2 + outerRadius * Math.sin(endAngle)
            const x4 = height / 2 + innerRadius * Math.cos(endAngle)
            const y4 = height / 2 + innerRadius * Math.sin(endAngle)

            return (
              <path
                key={index}
                d={`M ${x1} ${y1} L ${x2} ${y2} A ${outerRadius} ${outerRadius} 0 0 1 ${x3} ${y3} L ${x4} ${y4} A ${innerRadius} ${innerRadius} 0 0 0 ${x1} ${y1}`}
                fill="currentColor"
                opacity={0.6 + value / 250}
              />
            )
          })}
        </svg>
      </div>
    )
  }

  if (mode === "line") {
    const points = values
      .map((val, i) => {
        const x = (i / (bars - 1)) * 400
        const y = height - (val / 100) * height
        return `${x},${y}`
      })
      .join(" ")

    return (
      <div className={cn("relative", className)} style={{ height }} {...props}>
        <svg className="h-full w-full" width={400} height={height}>
          <polyline
            points={points}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            opacity={0.8}
          />
          <polyline
            points={`0,${height} ${points} 400,${height}`}
            fill="currentColor"
            opacity={0.1}
          />
        </svg>
      </div>
    )
  }

  return (
    <div
      className={cn("relative flex items-end gap-1", className)}
      style={{ height }}
      {...props}
    >
      {values.map((value, index) => (
        <div
          key={index}
          className="bg-foreground flex-1 transition-all duration-100 ease-out"
          style={{
            height: `${value}%`,
            opacity: 0.6 + value / 250,
          }}
        />
      ))}
    </div>
  )
}
