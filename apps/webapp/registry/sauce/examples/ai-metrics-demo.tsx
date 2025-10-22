"use client"

import { Clock, Cpu, TrendingUp, Zap } from "lucide-react"

import { HudAiMetrics } from "@/registry/sauce/ui/hud-ai-metrics"

export default function AiMetricsDemo() {
  const metrics = [
    {
      label: "Tokens",
      value: "2.5K",
      change: 12.5,
      icon: Zap,
      trend: "up" as const,
    },
    {
      label: "Latency",
      value: "45ms",
      change: -8.3,
      icon: Clock,
      trend: "down" as const,
    },
    {
      label: "CPU Usage",
      value: "67%",
      icon: Cpu,
      trend: "neutral" as const,
    },
    {
      label: "Success Rate",
      value: "99.2%",
      change: 0.5,
      icon: TrendingUp,
      trend: "up" as const,
    },
  ]

  return <HudAiMetrics metrics={metrics} columns={4} animated corners />
}
