"use client"

import * as React from "react"
import { Info } from "lucide-react"

import { cn } from "@/lib/utils"

export interface HudStatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  label?: string
  value: string | number
  change?: { value: string; trend: "up" | "down" | "neutral" }
  subtitle?: string
  info?: boolean
  icon?: React.ReactNode
  actions?: React.ReactNode
  chart?: React.ReactNode
  corners?: boolean
  glow?: boolean
  scanline?: boolean
}

const HudStatCard = React.forwardRef<HTMLDivElement, HudStatCardProps>(
  (
    {
      className,
      title,
      label,
      value,
      change,
      subtitle,
      info = false,
      icon,
      actions,
      chart,
      corners = true,
      glow = false,
      scanline = false,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "border-hud-border bg-hud-bg relative border-2 p-6",
          corners && "hud-corners",
          scanline && "hud-scanline",
          glow &&
            "transition-shadow hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]",
          className
        )}
        {...props}
      >
        {(title || label || actions) && (
          <div className="mb-4 flex items-start justify-between">
            <div className="flex items-center gap-2">
              <span className="text-hud-text-secondary font-mono text-xs tracking-wider uppercase">
                {title || label}
              </span>
              {info && (
                <button className="text-hud-text-secondary/40 hover:text-hud-text-secondary transition-colors">
                  <Info className="h-3 w-3" />
                </button>
              )}
            </div>
            {actions && (
              <div className="flex items-center gap-2">{actions}</div>
            )}
            {icon && !actions && <div className="text-hud-accent">{icon}</div>}
          </div>
        )}

        <div className="mb-4 space-y-2">
          <div className="text-hud-text font-mono text-3xl font-bold">
            {value}
          </div>

          <div className="flex items-center gap-3">
            {change && (
              <div className="flex items-center gap-2">
                {change.trend === "up" && (
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    className="text-green-500"
                  >
                    <path
                      d="M6 2L6 10M6 2L2 6M6 2L10 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="square"
                    />
                  </svg>
                )}
                {change.trend === "down" && (
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    className="text-red-500"
                  >
                    <path
                      d="M6 10L6 2M6 10L2 6M6 10L10 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="square"
                    />
                  </svg>
                )}
                <span
                  className={cn(
                    "font-mono text-xs font-bold",
                    change.trend === "up" && "text-green-500",
                    change.trend === "down" && "text-red-500",
                    change.trend === "neutral" && "text-hud-text-secondary"
                  )}
                >
                  {change.value}
                </span>
              </div>
            )}
            {subtitle && (
              <span className="text-hud-text-secondary font-mono text-xs">
                {subtitle}
              </span>
            )}
          </div>
        </div>

        {chart && <div className="mt-4">{chart}</div>}
      </div>
    )
  }
)
HudStatCard.displayName = "HudStatCard"

export { HudStatCard }
