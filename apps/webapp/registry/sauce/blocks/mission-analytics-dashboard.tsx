"use client"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudLineChart } from "@/registry/sauce/ui/hud-line-chart"
import { HudBarChart } from "@/registry/sauce/ui/hud-bar-chart"
import { HudRadarChart } from "@/registry/sauce/ui/hud-radar-chart"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { generateTimeSeriesData, HUD_COLORS } from "@/lib/chart-utils"

interface MissionAnalyticsDashboardProps {
  className?: string
}

export function MissionAnalyticsDashboard({ className }: MissionAnalyticsDashboardProps) {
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
            <h1 className="text-xl font-bold uppercase tracking-wider">Mission Analytics Dashboard</h1>
            <p className="text-xs text-muted-foreground">Real-time operational intelligence</p>
          </div>
          <div className="flex items-center gap-2">
            <HudBadge variant="default">LIVE</HudBadge>
            <HudButton variant="ghost" size="sm">
              ↻
            </HudButton>
            <HudButton variant="ghost" size="sm">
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
            <h2 className="text-xs font-bold uppercase mb-4 text-muted-foreground">Mission Status</h2>
            <div className="space-y-4">
              <div>
                <div className="text-3xl font-bold text-green-500">1,536</div>
                <div className="text-[10px] text-muted-foreground uppercase">Active Missions</div>
              </div>
              <div>
                <div className="text-3xl font-bold">892</div>
                <div className="text-[10px] text-muted-foreground uppercase">Completed Today</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-yellow-500">47</div>
                <div className="text-[10px] text-muted-foreground uppercase">Pending Review</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-red-500">12</div>
                <div className="text-[10px] text-muted-foreground uppercase">Critical Alerts</div>
              </div>
            </div>
          </HudContainer>

          <HudContainer variant="default" className="p-4">
            <h2 className="text-xs font-bold uppercase mb-4 text-muted-foreground">Agent Performance</h2>
            <HudRadarChart
              data={performanceData}
              series={[{ dataKey: "value", name: "Performance", color: HUD_COLORS.success }]}
              angleKey="category"
              size={250}
              glowEffect
            />
          </HudContainer>
        </div>

        {/* Center Column - Charts */}
        <div className="col-span-6 space-y-4">
          <HudContainer variant="default" className="p-4">
            <h2 className="text-xs font-bold uppercase mb-4 text-muted-foreground">Mission Activity Trends</h2>
            <HudLineChart
              data={missionData}
              series={[
                { dataKey: "series1", name: "Completed", color: HUD_COLORS.success, strokeWidth: 2 },
                { dataKey: "series2", name: "In Progress", color: HUD_COLORS.warning, strokeWidth: 2 },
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
            <h2 className="text-xs font-bold uppercase mb-4 text-muted-foreground">Regional Distribution</h2>
            <HudBarChart
              data={regionData}
              series={[{ dataKey: "series1", name: "Missions", fill: HUD_COLORS.primary }]}
              xAxisKey="category"
              height={250}
              glowEffect
            />
          </HudContainer>
        </div>

        {/* Right Column - Activity Feed */}
        <div className="col-span-3 space-y-4">
          <HudContainer variant="default" className="p-4">
            <h2 className="text-xs font-bold uppercase mb-4 text-muted-foreground">Recent Activity</h2>
            <div className="space-y-3 uppercase font-mono text-xs max-h-[600px] overflow-y-auto text-muted-foreground">
              {[
                { time: "14:23", event: "Mission Alpha-7 completed", status: "success" },
                { time: "14:18", event: "Agent deployed to sector 9", status: "info" },
                { time: "14:12", event: "Critical alert: Zone breach", status: "danger" },
                { time: "14:05", event: "Data sync completed", status: "success" },
                { time: "13:58", event: "New mission assigned", status: "info" },
                { time: "13:45", event: "Equipment check passed", status: "success" },
                { time: "13:32", event: "Communication established", status: "info" },
                { time: "13:21", event: "Target acquired", status: "success" },
                { time: "13:15", event: "Backup requested", status: "warning" },
                { time: "13:08", event: "Perimeter secured", status: "success" },
              ].map((activity, i) => (
                <div key={i} className="flex items-start gap-2 pb-3 border-b border-border/30 last:border-0">
                  <div
                    className={`w-1.5 h-1.5 rounded-full mt-1 ${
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
                    <div className="text-muted-foreground font-mono uppercase tracking-wider">{activity.time}</div>
                    <div className="mt-1 font-mono uppercase text-white/60">{activity.event}</div>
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
