"use client"

import { generateTimeSeriesData, HUD_COLORS } from "@/lib/chart-utils"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudBarChart } from "@/registry/sauce/ui/hud-bar-chart"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudLineChart } from "@/registry/sauce/ui/hud-line-chart"
import { HudRadarChart } from "@/registry/sauce/ui/hud-radar-chart"

interface MissionAnalyticsDashboardProps {
  className?: string
}

export function MissionAnalyticsDashboard({
  className,
}: MissionAnalyticsDashboardProps) {
  const missionData = generateTimeSeriesData(30, 3, {
    min: 150,
    max: 450,
    trend: "up",
    interval: "day",
  })

  const regionData = [
    { category: "North America", series1: 342 },
    { category: "Europe", series1: 289 },
    { category: "Asia Pacific", series1: 412 },
    { category: "Middle East", series1: 178 },
    { category: "South America", series1: 156 },
  ]

  const performanceData = [
    { category: "Speed", value: 92, max: 100 },
    { category: "Accuracy", value: 88, max: 100 },
    { category: "Stealth", value: 76, max: 100 },
    { category: "Combat", value: 85, max: 100 },
    { category: "Intel", value: 94, max: 100 },
    { category: "Survival", value: 81, max: 100 },
  ]

  return (
    <div className={className}>
      {/* Header */}
      <HudContainer variant="panel" className="mb-4">
        <div className="flex items-center justify-between p-4">
          <div>
            <h1 className="text-foreground-secondary font-mono text-sm font-bold tracking-[-0.03em] uppercase">
              Mission Analytics Dashboard
            </h1>
            <p className="text-foreground-secondary font-mono text-xs">
              Real-time operational intelligence
            </p>
          </div>
          <div className="flex items-center gap-2">
            <HudBadge variant="default">LIVE</HudBadge>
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
        </div>
      </HudContainer>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-4">
        {/* Left Column - Stats */}
        <div className="col-span-3 space-y-4">
          <HudContainer variant="default" className="p-4">
            <h2 className="text-muted-foreground mb-4 font-mono text-xs font-bold tracking-[-0.03em] uppercase">
              Mission Status
            </h2>
            <div className="space-y-4">
              <div>
                <div className="font-mono text-sm tracking-[-0.03em] text-green-500">
                  1,536
                </div>
                <div className="text-muted-foreground font-mono text-[10px] uppercase">
                  Active Missions
                </div>
              </div>
              <div>
                <div className="font-mono text-sm tracking-[-0.03em]">892</div>
                <div className="text-muted-foreground font-mono text-[10px] uppercase">
                  Completed Today
                </div>
              </div>
              <div>
                <div className="font-mono text-sm tracking-[-0.03em] text-yellow-500">
                  47
                </div>
                <div className="text-muted-foreground font-mono text-[10px] uppercase">
                  Pending Review
                </div>
              </div>
              <div>
                <div className="font-mono text-sm tracking-[-0.03em] text-red-500">
                  12
                </div>
                <div className="text-muted-foreground font-mono text-[10px] uppercase">
                  Critical Alerts
                </div>
              </div>
            </div>
          </HudContainer>

          <HudContainer variant="default" className="p-4">
            <h2 className="text-foreground-secondary mb-4 font-mono text-sm font-bold tracking-[-0.03em] uppercase">
              Agent Performance
            </h2>
            <HudRadarChart
              data={performanceData}
              series={[
                {
                  dataKey: "value",
                  name: "Performance",
                  color: HUD_COLORS.success,
                },
              ]}
              angleKey="category"
              size={250}
              glowEffect
            />
          </HudContainer>
        </div>

        {/* Center Column - Charts */}
        <div className="col-span-6 space-y-4">
          <HudContainer variant="default" className="p-4">
            <h2 className="text-foreground-secondary mb-4 font-mono text-sm font-bold tracking-[-0.03em] uppercase">
              Mission Activity Trends
            </h2>
            <HudLineChart
              data={missionData}
              series={[
                {
                  dataKey: "series1",
                  name: "Completed",
                  color: HUD_COLORS.success,
                  strokeWidth: 2,
                },
                {
                  dataKey: "series2",
                  name: "In Progress",
                  color: HUD_COLORS.warning,
                  strokeWidth: 2,
                },
                {
                  dataKey: "series3",
                  name: "Failed",
                  color: HUD_COLORS.danger,
                  strokeWidth: 2,
                  strokeDasharray: "5 5",
                },
              ]}
              xAxisKey="date"
              height={300}
              glowEffect
            />
          </HudContainer>

          <HudContainer variant="default" className="p-4">
            <h2 className="text-foreground-secondary mb-4 font-mono text-sm font-bold tracking-[-0.03em] uppercase">
              Regional Distribution
            </h2>
            <HudBarChart
              data={regionData}
              series={[
                {
                  dataKey: "series1",
                  name: "Missions",
                  fill: HUD_COLORS.primary,
                },
              ]}
              xAxisKey="category"
              height={250}
              glowEffect
            />
          </HudContainer>
        </div>

        {/* Right Column - Activity Feed */}
        <div className="col-span-3 space-y-4">
          <HudContainer variant="default" className="p-4">
            <h2 className="text-foreground-secondary mb-4 font-mono text-sm font-bold tracking-[-0.03em] uppercase">
              Recent Activity
            </h2>
            <div className="text-muted-foreground max-h-[600px] space-y-3 overflow-y-auto font-mono text-xs uppercase">
              {[
                {
                  time: "14:23",
                  event: "Mission Alpha-7 completed",
                  status: "success",
                },
                {
                  time: "14:18",
                  event: "Agent deployed to sector 9",
                  status: "info",
                },
                {
                  time: "14:12",
                  event: "Critical alert: Zone breach",
                  status: "danger",
                },
                {
                  time: "14:05",
                  event: "Data sync completed",
                  status: "success",
                },
                {
                  time: "13:58",
                  event: "New mission assigned",
                  status: "info",
                },
                {
                  time: "13:45",
                  event: "Equipment check passed",
                  status: "success",
                },
                {
                  time: "13:32",
                  event: "Communication established",
                  status: "info",
                },
                { time: "13:21", event: "Target acquired", status: "success" },
                { time: "13:15", event: "Backup requested", status: "warning" },
                {
                  time: "13:08",
                  event: "Perimeter secured",
                  status: "success",
                },
              ].map((activity, i) => (
                <div
                  key={i}
                  className="border-border/30 flex items-start gap-2 border-b pb-3 last:border-0"
                >
                  <div
                    className={`mt-1 h-1.5 w-1.5 rounded-full ${
                      activity.status === "success"
                        ? "bg-green-500"
                        : activity.status === "danger"
                          ? "bg-red-500"
                          : activity.status === "warning"
                            ? "bg-yellow-500"
                            : "bg-blue-500"
                    }`}
                  />
                  <div className="flex-1">
                    <div className="text-foreground-secondary font-mono tracking-wider uppercase">
                      {activity.time}
                    </div>
                    <div className="text-foreground-secondary mt-1 font-mono text-xs tracking-[-0.03em] uppercase">
                      {activity.event}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </HudContainer>
        </div>
      </div>
    </div>
  )
}
