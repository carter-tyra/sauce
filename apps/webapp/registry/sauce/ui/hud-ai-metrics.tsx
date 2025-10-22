"use client"

import type * as React from "react"
import { Activity, Clock, DollarSign, Zap } from "lucide-react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"
import { HudCard } from "@/registry/sauce/ui/hud-card"

export interface AiMetric {
  label: string
  value: string | number
  change?: number
  icon?: React.ElementType
  trend?: "up" | "down" | "neutral"
}

export interface HudAiMetricsProps {
  metrics: AiMetric[]
  columns?: 2 | 3 | 4
  animated?: boolean
  corners?: boolean
  className?: string
}

const defaultIcons = {
  requests: Activity,
  latency: Clock,
  cost: DollarSign,
  tokens: Zap,
}

export function HudAiMetrics({
  metrics,
  columns = 4,
  animated = true,
  corners = true,
  className,
}: HudAiMetricsProps) {
  const gridCols = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  }

  return (
    <div className={cn("grid gap-4", gridCols[columns], className)}>
      {metrics.map((metric, index) => {
        const Icon: React.ElementType = metric.icon as React.ElementType
        const trendColor =
          metric.trend === "up"
            ? "text-green-500"
            : metric.trend === "down"
              ? "text-red-500"
              : "text-hud-text-secondary"

        return (
          <motion.div
            key={metric.label}
            initial={animated ? { opacity: 0, y: 20 } : undefined}
            animate={animated ? { opacity: 1, y: 0 } : undefined}
            transition={animated ? { delay: index * 0.1 } : undefined}
          >
            <HudCard className="p-4">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-hud-text-secondary font-mono text-xs tracking-wider uppercase">
                    {metric.label}
                  </p>
                  <p className="text-hud-text font-mono text-2xl font-bold">
                    {metric.value}
                  </p>
                  {metric.change !== undefined && (
                    <p className={cn("font-mono text-xs", trendColor)}>
                      {metric.change > 0 ? "+" : ""}
                      {metric.change}%
                    </p>
                  )}
                </div>
                {typeof Icon === "function" && (
                  <div className="border-hud-border bg-hud-background rounded border p-2">
                    <Icon className="text-hud-accent h-5 w-5" />
                  </div>
                )}
              </div>
            </HudCard>
          </motion.div>
        )
      })}
    </div>
  )
}
