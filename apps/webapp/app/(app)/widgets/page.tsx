"use client"

import { HudStatCard } from "@/registry/sauce/ui/hud-stat-card"
import { HudGauge } from "@/registry/sauce/ui/hud-gauge"
import { HudSparkline } from "@/registry/sauce/ui/hud-sparkline"
import { HudHeatmap } from "@/registry/sauce/ui/hud-heatmap"
import { HudContainer } from "@/registry/sauce/ui/hud-container"

export default function WidgetsPage() {
  return (
    <div className="min-h-screen p-8 pt-[100px]">
      <div className="max-w-7xl mx-auto space-y-2">
        {/* Header */}
          <h1 className="text-2xl font-mono text-hud-text uppercase">Data Visualization Widgets</h1>
          <p className="text-xs font-mono text-hud-text-secondary mt-2">
            HUD-inspired data widgets for metrics and analytics
          </p>

        {/* Stat Cards */}
        <HudContainer variant="accent" label="Stat Cards" className="text-foreground-secondary">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <HudStatCard
              label="Active Agents"
              value="1,247"
              change={{ value: "12.5", trend: "up" }}
              icon={
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
                  <path d="M4 20C4 16 7 14 12 14C17 14 20 16 20 20" stroke="currentColor" strokeWidth="2" />
                </svg>
              }
              corners
              glow
            />

            <HudStatCard
              label="Mission Success"
              value="94.2%"
              change={{ value: "3.1", trend: "up" }}
              icon={
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                  <path d="M8 12L11 15L16 9" stroke="currentColor" strokeWidth="2" />
                </svg>
              }
              corners
              glow
            />

            <HudStatCard
              label="Threat Level"
              value="Medium"
              change={{ value: "-5.3", trend: "down" }}
              icon={
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 2L4 6V12C4 17 8 21 12 22C16 21 20 17 20 12V6L12 2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path d="M12 8V12M12 16H12.01" stroke="currentColor" strokeWidth="2" />
                </svg>
              }
              corners
              scanline
            />

            <HudStatCard
              label="Intel Reports"
              value="342"
              change={{ value: "0", trend: "neutral" }}
              icon={
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M4 4H14L20 10V20H4V4Z" stroke="currentColor" strokeWidth="2" />
                  <path d="M14 4V10H20" stroke="currentColor" strokeWidth="2" />
                </svg>
              }
              corners
            />
          </div>
        </HudContainer>

        {/* Gauges */}
        <HudContainer variant="panel" label="Circular Gauges">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 place-items-center">
            <HudGauge value={75} label="System Health" size="sm" glow />
            <HudGauge value={92} label="Operational Status" size="md" glow />
            <HudGauge value={45} label="Resource Usage" size="lg" glow />
          </div>
        </HudContainer>

        {/* Sparklines */}
        <HudContainer variant="tabbed" label="Sparkline Charts">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <HudSparkline data={[45, 52, 48, 61, 58, 72, 69, 78, 75, 82]} label="Agent Activity" glow />
            <HudSparkline data={[82, 78, 85, 79, 72, 68, 65, 58, 52, 48]} label="Threat Level" trend="down" glow />
            <HudSparkline data={[50, 55, 52, 58, 62, 59, 65, 68, 72, 75]} label="Mission Success" trend="up" glow />
            <HudSparkline data={[30, 35, 32, 38, 42, 45, 48, 52, 55, 58]} label="Intel Reports" glow />
            <HudSparkline data={[90, 88, 92, 89, 91, 93, 90, 94, 92, 95]} label="System Uptime" glow />
            <HudSparkline data={[60, 58, 62, 59, 61, 60, 62, 61, 63, 62]} label="Network Load" trend="neutral" glow />
          </div>
        </HudContainer>

        {/* Heatmaps */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <HudContainer variant="angular" label="Activity Heatmap">
            <div className="flex justify-center">
              <HudHeatmap
                data={[
                  [12, 45, 67, 89, 34, 56, 78],
                  [23, 56, 78, 90, 45, 67, 89],
                  [34, 67, 89, 12, 56, 78, 90],
                  [45, 78, 90, 23, 67, 89, 12],
                  [56, 89, 12, 34, 78, 90, 23],
                ]}
                labels={{
                  x: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
                  y: ["W1", "W2", "W3", "W4", "W5"],
                }}
                cellSize={35}
                corners
              />
            </div>
          </HudContainer>

          <HudContainer variant="striped" label="Threat Distribution">
            <div className="flex justify-center">
              <HudHeatmap
                data={[
                  [5, 15, 25, 35],
                  [10, 20, 30, 40],
                  [15, 25, 35, 45],
                  [20, 30, 40, 50],
                  [25, 35, 45, 55],
                  [30, 40, 50, 60],
                ]}
                labels={{
                  x: ["Q1", "Q2", "Q3", "Q4"],
                  y: ["R1", "R2", "R3", "R4", "R5", "R6"],
                }}
                cellSize={40}
                showValues
                corners
              />
            </div>
          </HudContainer>
        </div>

        {/* Combined Dashboard Example */}
        <HudContainer variant="accent" label="Metrics Dashboard">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="space-y-6">
              <HudStatCard label="Total Operations" value="2,847" change={{ value: "8.2", trend: "up" }} corners glow />
              <HudStatCard label="Active Missions" value="127" change={{ value: "-2.1", trend: "down" }} corners />
              <HudStatCard label="Completed Today" value="45" change={{ value: "15.3", trend: "up" }} corners glow />
            </div>

            <div className="flex flex-col items-center justify-center gap-6">
              <HudGauge value={87} label="Overall Performance" size="lg" glow />
            </div>

            <div className="space-y-4">
              <HudSparkline data={[45, 52, 48, 61, 58, 72, 69, 78, 75, 82]} label="Weekly Trend" glow />
              <HudSparkline data={[30, 35, 32, 38, 42, 45, 48, 52, 55, 58]} label="Agent Deployment" glow />
              <HudSparkline data={[90, 88, 92, 89, 91, 93, 90, 94, 92, 95]} label="Success Rate" glow />
              <HudSparkline data={[60, 58, 62, 59, 61, 60, 62, 61, 63, 62]} label="Resource Usage" glow />
            </div>
          </div>
        </HudContainer>
      </div>
    </div>
  )
}
