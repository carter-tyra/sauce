"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  label?: string
  unit?: string
  variant?: "horizontal" | "vertical" | "circular"
  segments?: number
}

const HudMeter = React.forwardRef<HTMLDivElement, HudMeterProps>(
  (
    {
      className,
      value,
      max = 100,
      label,
      unit,
      variant = "horizontal",
      segments = 10,
      ...props
    },
    ref
  ) => {
    const percentage = Math.min((value / max) * 100, 100)
    const filledSegments = Math.floor((percentage / 100) * segments)

    if (variant === "circular") {
      const radius = 40
      const circumference = 2 * Math.PI * radius
      const strokeDashoffset =
        circumference - (percentage / 100) * circumference

      return (
        <div
          ref={ref}
          className={cn(
            "relative inline-flex flex-col items-center gap-2",
            className
          )}
          {...props}
        >
          <div className="relative">
            <svg width="100" height="100" className="-rotate-90 transform">
              <circle
                cx="50"
                cy="50"
                r={radius}
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                className="text-border"
              />
              <circle
                cx="50"
                cy="50"
                r={radius}
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="text-foreground transition-all duration-300"
                strokeLinecap="square"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-mono text-2xl font-bold">
                {Math.round(percentage)}
                <span className="text-muted-foreground text-xs">%</span>
              </span>
            </div>
          </div>
          {label && (
            <span className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
              {label}
            </span>
          )}
        </div>
      )
    }

    if (variant === "vertical") {
      return (
        <div
          ref={ref}
          className={cn("flex flex-col items-center gap-2", className)}
          {...props}
        >
          <div className="flex h-40 flex-col-reverse gap-0.5">
            {Array.from({ length: segments }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  "border-border h-3 w-8 border transition-all",
                  i < filledSegments ? "bg-foreground" : "bg-background"
                )}
              />
            ))}
          </div>
          <div className="text-center">
            <div className="font-mono text-lg font-bold">
              {value}
              {unit && (
                <span className="text-muted-foreground ml-1 text-xs">
                  {unit}
                </span>
              )}
            </div>
            {label && (
              <div className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
                {label}
              </div>
            )}
          </div>
        </div>
      )
    }

    return (
      <div ref={ref} className={cn("space-y-2", className)} {...props}>
        <div className="flex items-center justify-between">
          {label && (
            <span className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
              {label}
            </span>
          )}
          <span className="font-mono text-sm font-bold">
            {value}
            {unit && (
              <span className="text-muted-foreground ml-1 text-xs">{unit}</span>
            )}
          </span>
        </div>
        <div className="flex gap-0.5">
          {Array.from({ length: segments }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "border-border h-4 flex-1 border transition-all",
                i < filledSegments ? "bg-foreground" : "bg-background"
              )}
            />
          ))}
        </div>
      </div>
    )
  }
)
HudMeter.displayName = "HudMeter"

export { HudMeter }
