"use client"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"
import { HudProgress } from "./hud-progress"

export interface HudAiTokenUsageProps {
  used: number
  limit: number
  showPercentage?: boolean
  showNumbers?: boolean
  variant?: "bar" | "circular" | "compact"
  corners?: boolean
  glow?: boolean
  className?: string
}

export function HudAiTokenUsage({
  used,
  limit,
  showPercentage = true,
  showNumbers = true,
  variant = "bar",
  corners = true,
  glow = false,
  className,
}: HudAiTokenUsageProps) {
  const percentage = Math.min((used / limit) * 100, 100)
  const isNearLimit = percentage > 80
  const isAtLimit = percentage >= 100

  if (variant === "compact") {
    return (
      <div
        className={cn(
          "inline-flex items-center gap-2 rounded border border-hud-border bg-hud-background px-3 py-1.5 font-mono text-xs",
          className,
        )}
      >
        <span className="text-hud-text-secondary">TOKENS:</span>
        <span
          className={cn("font-bold", isAtLimit ? "text-red-500" : isNearLimit ? "text-yellow-500" : "text-hud-accent")}
        >
          {used.toLocaleString()}
        </span>
        <span className="text-hud-text-secondary">/</span>
        <span className="text-hud-text-secondary">{limit.toLocaleString()}</span>
      </div>
    )
  }

  if (variant === "circular") {
    const circumference = 2 * Math.PI * 40
    const strokeDashoffset = circumference - (percentage / 100) * circumference

    return (
      <div className={cn("relative inline-flex items-center", className)}>
        <svg className="h-24 w-24 -rotate-90 transform">
          <circle
            cx="48"
            cy="48"
            r="40"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-hud-border"
          />
          <motion.circle
            cx="48"
            cy="48"
            r="40"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.5 }}
            className={cn(isAtLimit ? "text-red-500" : isNearLimit ? "text-yellow-500" : "text-hud-accent")}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-lg font-bold text-hud-text">{Math.round(percentage)}%</span>
          <span className="font-mono text-xs text-hud-text-secondary">tokens</span>
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        "relative space-y-2 border border-hud-border bg-hud-background p-4",
        glow && "shadow-[0_0_15px_rgba(0,255,255,0.3)]",
        className,
      )}
    >
      {corners && (
        <>
          <div className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-hud-accent" />
          <div className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-hud-accent" />
          <div className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-hud-accent" />
          <div className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-hud-accent" />
        </>
      )}

      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-wider text-hud-text-secondary">Token Usage</span>
        {showPercentage && (
          <span
            className={cn(
              "font-mono text-sm font-bold",
              isAtLimit ? "text-red-500" : isNearLimit ? "text-yellow-500" : "text-hud-accent",
            )}
          >
            {Math.round(percentage)}%
          </span>
        )}
      </div>

      <HudProgress value={percentage} variant={isAtLimit ? "glow" : isNearLimit ? "glow" : "default"} />

      {showNumbers && (
        <div className="flex items-center justify-between font-mono text-xs text-hud-text-secondary">
          <span>{used.toLocaleString()} used</span>
          <span>{limit.toLocaleString()} limit</span>
        </div>
      )}
    </div>
  )
}
