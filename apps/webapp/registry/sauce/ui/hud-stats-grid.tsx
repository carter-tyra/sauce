"use client"

import * as React from "react"
import { Minus, TrendingDown, TrendingUp } from "lucide-react"

import { cn } from "@/lib/utils"

export interface StatItem {
  label: string
  value: string | number
  change?: {
    value: number
    trend: "up" | "down" | "neutral"
  }
  icon?: React.ReactNode
  description?: string
}

export interface HudStatsGridProps {
  stats: StatItem[]
  columns?: 2 | 3 | 4
  trend?: boolean
  className?: string
}

export function HudStatsGrid({
  stats,
  columns = 4,
  trend = true,
  className,
}: HudStatsGridProps) {
  const gridCols = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
  }

  return (
    <div className={cn("w-full", className)}>
      <div className={cn("grid gap-4", gridCols[columns])}>
        {stats.map((stat, index) => (
          <StatCard key={index} stat={stat} showTrend={trend} />
        ))}
      </div>
    </div>
  )
}

function StatCard({ stat, showTrend }: { stat: StatItem; showTrend: boolean }) {
  const getTrendIcon = (trend: "up" | "down" | "neutral") => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-3 w-3" />
      case "down":
        return <TrendingDown className="h-3 w-3" />
      case "neutral":
        return <Minus className="h-3 w-3" />
    }
  }

  const getTrendColor = (trend: "up" | "down" | "neutral") => {
    switch (trend) {
      case "up":
        return "text-green-500"
      case "down":
        return "text-red-500"
      case "neutral":
        return "text-foreground/60"
    }
  }

  return (
    <div className="border-foreground/20 bg-background hover:border-foreground/40 border p-4 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="text-foreground/60 font-mono text-xs tracking-wider uppercase">
            {stat.label}
          </div>
          <div className="text-foreground mt-2 font-mono text-2xl font-bold">
            {stat.value}
          </div>
          {stat.description && (
            <div className="text-foreground/60 mt-1 text-xs">
              {stat.description}
            </div>
          )}
          {showTrend && stat.change && (
            <div
              className={cn(
                "mt-2 flex items-center gap-1 font-mono text-xs",
                getTrendColor(stat.change.trend)
              )}
            >
              {getTrendIcon(stat.change.trend)}
              <span>
                {stat.change.value > 0 ? "+" : ""}
                {stat.change.value}%
              </span>
            </div>
          )}
        </div>
        {stat.icon && <div className="text-foreground/40">{stat.icon}</div>}
      </div>
    </div>
  )
}
