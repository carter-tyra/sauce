"use client"

import * as React from "react"
import { motion } from "motion/react"

import { generateTimeSeriesData, HUD_COLORS } from "@/lib/chart-utils"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudBarChart } from "@/registry/sauce/ui/hud-bar-chart"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudLineChart } from "@/registry/sauce/ui/hud-line-chart"

interface PremiumAIAgentDashboardProps {
  className?: string
}

export function PremiumAIAgentDashboard({
  className,
}: PremiumAIAgentDashboardProps) {
  const [timeRange, setTimeRange] = React.useState<"1h" | "24h" | "7d" | "30d">(
    "24h"
  )
  const [selectedAgent, setSelectedAgent] = React.useState<string | null>(null)

  const requestData = generateTimeSeriesData(48, 3, {
    min: 1200,
    max: 3200,
    trend: "up",
    interval: "hour",
  })

  const responseTimeData = generateTimeSeriesData(48, 1, {
    min: 150,
    max: 450,
    trend: "down",
    interval: "hour",
  })

  const tokenUsageData = [
    { category: "GPT-4", value: 2847293 },
    { category: "GPT-3.5", value: 1923847 },
    { category: "Claude", value: 892374 },
    { category: "Gemini", value: 456829 },
  ]

  const agents = [
    {
      id: "agt-001",
      name: "Customer Support",
      status: "active",
      requests: 12847,
      uptime: 99.9,
    },
    {
      id: "agt-002",
      name: "Data Analysis",
      status: "active",
      requests: 8392,
      uptime: 99.7,
    },
    {
      id: "agt-003",
      name: "Content Generation",
      status: "idle",
      requests: 5621,
      uptime: 98.2,
    },
    {
      id: "agt-004",
      name: "Code Assistant",
      status: "active",
      requests: 15293,
      uptime: 99.8,
    },
    {
      id: "agt-005",
      name: "Research Agent",
      status: "maintenance",
      requests: 3847,
      uptime: 95.4,
    },
    {
      id: "agt-006",
      name: "Translation",
      status: "active",
      requests: 9284,
      uptime: 99.5,
    },
  ]

  const recentActivity = [
    {
      time: "2m ago",
      agent: "Customer Support",
      action: "Processed 127 requests",
      status: "success",
    },
    {
      time: "5m ago",
      agent: "Code Assistant",
      action: "Generated 43 code snippets",
      status: "success",
    },
    {
      time: "8m ago",
      agent: "Data Analysis",
      action: "Completed analysis job",
      status: "success",
    },
    {
      time: "12m ago",
      agent: "Research Agent",
      action: "Maintenance started",
      status: "warning",
    },
    {
      time: "15m ago",
      agent: "Content Generation",
      action: "Rate limit reached",
      status: "error",
    },
    {
      time: "18m ago",
      agent: "Translation",
      action: "Processed 89 translations",
      status: "success",
    },
    {
      time: "22m ago",
      agent: "Customer Support",
      action: "Peak load handled",
      status: "success",
    },
    {
      time: "25m ago",
      agent: "Code Assistant",
      action: "Model updated",
      status: "info",
    },
  ]

  return (
    <div className={className}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 flex items-center justify-between"
      >
        <div>
          <h1 className="text-foreground-secondary font-mono text-sm font-bold tracking-[-0.03em] uppercase">
            AI Agent Dashboard
          </h1>
          <p className="text-foreground-secondary mt-1 font-mono text-xs uppercase">
            Real-time performance monitoring and analytics
          </p>
        </div>
        <div className="flex items-center gap-2">
          <HudButton
            variant={timeRange === "1h" ? "default" : "ghost"}
            size="sm"
            onClick={() => setTimeRange("1h")}
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            1H
          </HudButton>
          <HudButton
            variant={timeRange === "24h" ? "default" : "ghost"}
            size="sm"
            onClick={() => setTimeRange("24h")}
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            24H
          </HudButton>
          <HudButton
            variant={timeRange === "7d" ? "default" : "ghost"}
            size="sm"
            onClick={() => setTimeRange("7d")}
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            7D
          </HudButton>
          <HudButton
            variant={timeRange === "30d" ? "default" : "ghost"}
            size="sm"
            onClick={() => setTimeRange("30d")}
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            30D
          </HudButton>
          <div className="bg-border mx-2 h-6 w-px" />
          <HudButton
            variant="ghost"
            size="sm"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            ↻
          </HudButton>
          <HudButton
            variant="ghost"
            size="sm"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            ⊕
          </HudButton>
        </div>
      </motion.div>
      {/* </CHANGE> */}

      <div className="grid grid-cols-12 gap-4">
        {/* Left sidebar - Key metrics */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="col-span-3 space-y-4"
        >
          <HudContainer variant="default" className="p-4">
            <div className="text-foreground-secondary mb-3 font-mono text-xs text-[10px] tracking-[-0.03em] uppercase">
              Total Requests
            </div>
            <div className="text-foreground-secondary mb-1 font-mono text-sm tracking-[-0.03em]">
              2.84M
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="font-mono text-xs tracking-[-0.03em] text-green-500 uppercase">
                ↑ 12.3%
              </span>
              <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                vs last period
              </span>
            </div>
          </HudContainer>

          <HudContainer variant="default" className="p-4">
            <div className="text-foreground-secondary mb-3 font-mono text-xs text-[10px] tracking-[-0.03em] uppercase">
              Avg Response Time
            </div>
            <div className="text-foreground-secondary mb-1 font-mono text-sm tracking-[-0.03em]">
              287ms
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="font-mono text-xs tracking-[-0.03em] text-green-500 uppercase">
                ↓ 8.7%
              </span>
              <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                improvement
              </span>
            </div>
          </HudContainer>

          <HudContainer variant="default" className="p-4">
            <div className="text-foreground-secondary mb-3 font-mono text-xs text-[10px] tracking-[-0.03em] uppercase">
              Success Rate
            </div>
            <div className="text-foreground-secondary mb-1 font-mono text-sm tracking-[-0.03em]">
              99.2%
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="font-mono text-xs tracking-[-0.03em] text-green-500 uppercase">
                ↑ 0.3%
              </span>
              <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                uptime
              </span>
            </div>
          </HudContainer>

          <HudContainer variant="default" className="p-4">
            <div className="text-foreground-secondary mb-3 font-mono text-xs text-[10px] tracking-[-0.03em] uppercase">
              Active Agents
            </div>
            <div className="text-foreground-secondary mb-1 font-mono text-sm tracking-[-0.03em]">
              4/6
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="font-mono text-xs tracking-[-0.03em] text-yellow-500 uppercase">
                ● 1 idle
              </span>
              <span className="font-mono text-xs tracking-[-0.03em] text-red-500 uppercase">
                ● 1 maintenance
              </span>
            </div>
          </HudContainer>

          <HudContainer variant="default" className="p-4">
            <div className="text-foreground-secondary mb-3 font-mono text-xs text-[10px] tracking-[-0.03em] uppercase">
              Token Usage
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  Input
                </span>
                <span className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                  847.2K
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  Output
                </span>
                <span className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                  1.2M
                </span>
              </div>
              <div className="border-border flex justify-between border-t pt-2">
                <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  Total
                </span>
                <span className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                  2.1M
                </span>
              </div>
            </div>
          </HudContainer>
        </motion.div>

        {/* Center content - Charts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-6 space-y-4"
        >
          <HudContainer variant="default" className="p-4">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-foreground-secondary font-mono text-sm tracking-[-0.03em] uppercase">
                  Request Volume
                </div>
                <div className="text-foreground-secondary mt-1 font-mono text-xs text-[10px] tracking-[-0.03em]">
                  Requests per hour over last 48 hours
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-blue-500" />
                  <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                    2XX
                  </span>
                  <span className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                    2.7M
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-yellow-500" />
                  <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                    4XX
                  </span>
                  <span className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                    89K
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-red-500" />
                  <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                    5XX
                  </span>
                  <span className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                    12K
                  </span>
                </div>
              </div>
            </div>
            <HudLineChart
              data={requestData}
              series={[
                {
                  dataKey: "series1",
                  name: "2XX",
                  color: HUD_COLORS.primary,
                  strokeWidth: 2,
                },
                {
                  dataKey: "series2",
                  name: "4XX",
                  color: HUD_COLORS.warning,
                  strokeWidth: 1.5,
                },
                {
                  dataKey: "series3",
                  name: "5XX",
                  color: HUD_COLORS.danger,
                  strokeWidth: 1.5,
                },
              ]}
              xAxisKey="date"
              height={280}
              glowEffect
            />
          </HudContainer>

          <HudContainer variant="default" className="p-4">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-foreground-secondary font-mono text-sm tracking-[-0.03em] uppercase">
                  Response Time
                </div>
                <div className="text-foreground-secondary mt-1 font-mono text-xs text-[10px] tracking-[-0.03em]">
                  Average response time in milliseconds
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  P50:
                </span>
                <span className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                  245ms
                </span>
                <span className="text-foreground-secondary ml-3 font-mono text-xs tracking-[-0.03em]">
                  P95:
                </span>
                <span className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                  487ms
                </span>
                <span className="text-foreground-secondary ml-3 font-mono text-xs tracking-[-0.03em]">
                  P99:
                </span>
                <span className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                  892ms
                </span>
              </div>
            </div>
            <HudLineChart
              data={responseTimeData}
              series={[
                {
                  dataKey: "series1",
                  name: "Response Time",
                  color: HUD_COLORS.success,
                  strokeWidth: 2,
                },
              ]}
              xAxisKey="date"
              height={200}
              glowEffect
            />
          </HudContainer>

          <HudContainer variant="default" className="p-4">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-foreground-secondary font-mono text-sm tracking-[-0.03em] uppercase">
                  Token Distribution
                </div>
                <div className="text-foreground-secondary mt-1 font-mono text-xs text-[10px] tracking-[-0.03em]">
                  Token usage by model type
                </div>
              </div>
            </div>
            <HudBarChart
              data={tokenUsageData}
              series={[
                { dataKey: "value", name: "Tokens", fill: HUD_COLORS.primary },
              ]}
              xAxisKey="category"
              height={200}
              glowEffect
            />
          </HudContainer>
        </motion.div>

        {/* Right sidebar - Agents and activity */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="col-span-3 space-y-4"
        >
          <HudContainer variant="default" className="p-4">
            <div className="text-foreground-secondary mb-4 font-mono text-sm tracking-[-0.03em] uppercase">
              Active Agents
            </div>
            <div className="max-h-[400px] space-y-2 overflow-y-auto">
              {agents.map((agent) => (
                <motion.button
                  key={agent.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedAgent(agent.id)}
                  className={`border-border hover:border-foreground/50 w-full border p-3 text-left transition-colors ${
                    selectedAgent === agent.id
                      ? "bg-foreground/5 border-foreground"
                      : ""
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                      {agent.name}
                    </span>
                    <HudBadge
                      variant={
                        agent.status === "active"
                          ? "default"
                          : agent.status === "idle"
                            ? "outline"
                            : "default"
                      }
                      className="font-mono text-[8px] tracking-[-0.03em]"
                    >
                      {agent.status.toUpperCase()}
                    </HudBadge>
                  </div>
                  <div className="text-foreground-secondary flex items-center justify-between font-mono text-xs text-[10px] tracking-[-0.03em]">
                    <span>{agent.requests.toLocaleString()} req</span>
                    <span>{agent.uptime}% uptime</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </HudContainer>

          <HudContainer variant="default" className="p-4">
            <div className="text-foreground-secondary mb-4 font-mono text-sm tracking-[-0.03em] uppercase">
              Recent Activity
            </div>
            <div className="max-h-[400px] space-y-3 overflow-y-auto text-[10px]">
              {recentActivity.map((activity, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-border/30 flex items-start gap-2 border-b pb-3 last:border-0"
                >
                  <div
                    className={`mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full ${
                      activity.status === "success"
                        ? "bg-green-500"
                        : activity.status === "error"
                          ? "bg-red-500"
                          : activity.status === "warning"
                            ? "bg-yellow-500"
                            : "bg-blue-500"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                      {activity.time}
                    </div>
                    <div className="text-foreground-secondary mt-0.5 font-mono text-sm tracking-[-0.03em]">
                      {activity.agent}
                    </div>
                    <div className="text-foreground-secondary mt-0.5 font-mono text-xs tracking-[-0.03em]">
                      {activity.action}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </HudContainer>
        </motion.div>
      </div>
      {/* </CHANGE> */}
    </div>
  )
}
