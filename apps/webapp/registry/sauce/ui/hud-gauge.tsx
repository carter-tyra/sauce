"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export interface HudGaugeProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  label?: string
  showValue?: boolean
  size?: "sm" | "md" | "lg"
  glow?: boolean
}

const HudGauge = React.forwardRef<HTMLDivElement, HudGaugeProps>(
  (
    {
      className,
      value,
      max = 100,
      label,
      showValue = true,
      size = "md",
      glow = false,
      ...props
    },
    ref
  ) => {
    const percentage = Math.min((value / max) * 100, 100)
    const radius = size === "sm" ? 40 : size === "lg" ? 80 : 60
    const strokeWidth = size === "sm" ? 6 : size === "lg" ? 10 : 8
    const circumference = 2 * Math.PI * radius
    const offset = circumference - (percentage / 100) * circumference

    return (
      <div
        ref={ref}
        className={cn("flex flex-col items-center gap-4", className)}
        {...props}
      >
        <div className="relative">
          <svg
            width={(radius + strokeWidth) * 2}
            height={(radius + strokeWidth) * 2}
            className={cn(
              glow && "drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]"
            )}
          >
            {/* Background circle */}
            <circle
              cx={radius + strokeWidth}
              cy={radius + strokeWidth}
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              className="text-hud-border"
            />
            {/* Progress circle */}
            <circle
              cx={radius + strokeWidth}
              cy={radius + strokeWidth}
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="square"
              className="text-hud-accent transition-all duration-500"
              transform={`rotate(-90 ${radius + strokeWidth} ${radius + strokeWidth})`}
            />
          </svg>

          {/* Center value */}
          {showValue && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className={cn(
                  "text-hud-text font-mono font-bold",
                  size === "sm" && "text-lg",
                  size === "md" && "text-2xl",
                  size === "lg" && "text-4xl"
                )}
              >
                {Math.round(percentage)}%
              </span>
            </div>
          )}
        </div>

        {label && (
          <span className="text-hud-text-secondary font-mono text-xs tracking-wider uppercase">
            {label}
          </span>
        )}
      </div>
    )
  }
)
HudGauge.displayName = "HudGauge"

export { HudGauge }
