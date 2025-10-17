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
  ({ className, value, max = 100, label, unit, variant = "horizontal", segments = 10, ...props }, ref) => {
    const percentage = Math.min((value / max) * 100, 100)
    const filledSegments = Math.floor((percentage / 100) * segments)

    if (variant === "circular") {
      const radius = 40
      const circumference = 2 * Math.PI * radius
      const strokeDashoffset = circumference - (percentage / 100) * circumference

      return (
        <div ref={ref} className={cn("relative inline-flex flex-col items-center gap-2", className)} {...props}>
          <div className="relative">
            <svg width="100" height="100" className="transform -rotate-90">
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
              <span className="text-2xl font-mono font-bold">
                {Math.round(percentage)}
                <span className="text-xs text-muted-foreground">%</span>
              </span>
            </div>
          </div>
          {label && <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{label}</span>}
        </div>
      )
    }

    if (variant === "vertical") {
      return (
        <div ref={ref} className={cn("flex flex-col items-center gap-2", className)} {...props}>
          <div className="flex flex-col-reverse gap-0.5 h-40">
            {Array.from({ length: segments }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  "w-8 h-3 border border-border transition-all",
                  i < filledSegments ? "bg-foreground" : "bg-background",
                )}
              />
            ))}
          </div>
          <div className="text-center">
            <div className="text-lg font-mono font-bold">
              {value}
              {unit && <span className="text-xs text-muted-foreground ml-1">{unit}</span>}
            </div>
            {label && <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{label}</div>}
          </div>
        </div>
      )
    }

    return (
      <div ref={ref} className={cn("space-y-2", className)} {...props}>
        <div className="flex items-center justify-between">
          {label && <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{label}</span>}
          <span className="text-sm font-mono font-bold">
            {value}
            {unit && <span className="text-xs text-muted-foreground ml-1">{unit}</span>}
          </span>
        </div>
        <div className="flex gap-0.5">
          {Array.from({ length: segments }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "flex-1 h-4 border border-border transition-all",
                i < filledSegments ? "bg-foreground" : "bg-background",
              )}
            />
          ))}
        </div>
      </div>
    )
  },
)
HudMeter.displayName = "HudMeter"

export { HudMeter }
