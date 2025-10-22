"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export interface HudSparklineProps
  extends React.HTMLAttributes<HTMLDivElement> {
  data: number[]
  label?: string
  showValue?: boolean
  trend?: "up" | "down" | "neutral"
  height?: number
  glow?: boolean
}

const HudSparkline = React.forwardRef<HTMLDivElement, HudSparklineProps>(
  (
    {
      className,
      data,
      label,
      showValue = true,
      trend,
      height = 40,
      glow = false,
      ...props
    },
    ref
  ) => {
    const width = 120
    const padding = 4

    const max = Math.max(...data)
    const min = Math.min(...data)
    const range = max - min || 1

    const points = data
      .map((value, index) => {
        const x = (index / (data.length - 1)) * (width - padding * 2) + padding
        const y =
          height - ((value - min) / range) * (height - padding * 2) - padding
        return `${x},${y}`
      })
      .join(" ")

    const currentValue = data[data.length - 1]
    const previousValue = data[data.length - 2]
    const autoTrend =
      currentValue > previousValue
        ? "up"
        : currentValue < previousValue
          ? "down"
          : "neutral"
    const displayTrend = trend || autoTrend

    return (
      <div
        ref={ref}
        className={cn("flex items-center gap-3", className)}
        {...props}
      >
        <svg
          width={width}
          height={height}
          className={cn(
            "border-border bg-hud-bg border",
            glow && "shadow-[0_0_8px_rgba(255,255,255,0.2)]"
          )}
        >
          <polyline
            points={points}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className={cn(
              displayTrend === "up" && "text-green-500",
              displayTrend === "down" && "text-red-500",
              displayTrend === "neutral" && "text-hud-accent"
            )}
          />
        </svg>

        <div className="flex flex-col gap-1">
          {label && <span className="font-sauce uppercase">{label}</span>}
          {showValue && (
            <div className="flex items-center gap-2">
              <span className="font-sauce">{currentValue}</span>
              {displayTrend === "up" && (
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  className="text-green-500"
                >
                  <path
                    d="M5 1L5 9M5 1L1 5M5 1L9 5"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="square"
                  />
                </svg>
              )}
              {displayTrend === "down" && (
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  className="text-red-500"
                >
                  <path
                    d="M5 9L5 1M5 9L1 5M5 9L9 5"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="square"
                  />
                </svg>
              )}
            </div>
          )}
        </div>
      </div>
    )
  }
)
HudSparkline.displayName = "HudSparkline"

export { HudSparkline }
