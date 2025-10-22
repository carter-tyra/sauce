"use client"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudLineChart } from "@/registry/sauce/ui/hud-line-chart"
import { HudBarChart } from "@/registry/sauce/ui/hud-bar-chart"
import { HudAreaChart } from "@/registry/sauce/ui/hud-area-chart"
import { HudRadarChart } from "@/registry/sauce/ui/hud-radar-chart"
import { HudRadialChart } from "@/registry/sauce/ui/hud-radial-chart"
import { HudCompositeChart } from "@/registry/sauce/ui/hud-composite-chart"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { generateTimeSeriesData, generateCategoricalData, HUD_COLORS } from "@/lib/chart-utils"

export default function ChartsPage() {
  // Generate demo data
  const timeSeriesData = generateTimeSeriesData(20, 2, { min: 200, max: 500, trend: "up" })
  const categoricalData = generateCategoricalData(["Alpha", "Beta", "Gamma", "Delta", "Epsilon"], 1, {
    min: 50,
    max: 100,
  })
  const radarData = [
    { category: "Speed", value: 85, max: 100 },
    { category: "Power", value: 72, max: 100 },
    { category: "Defense", value: 90, max: 100 },
    { category: "Stealth", value: 65, max: 100 },
    { category: "Range", value: 78, max: 100 },
    { category: "Accuracy", value: 88, max: 100 },
  ]
  const radialData = [
    { name: "Mission A", value: 75, fill: HUD_COLORS.primary },
    { name: "Mission B", value: 60, fill: HUD_COLORS.secondary },
    { name: "Mission C", value: 90, fill: HUD_COLORS.accent },
  ]

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground">HUD Chart Components</h1>
        <p className="text-xs text-foreground-secondary font-mono uppercase tracking-[-0.03em]">Monochromatic, HUD-inspired data visualization components for SauceUI</p>
      </div>

      {/* Line Charts */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground">Line Charts</h2>
          <HudBadge variant="outline">Time Series</HudBadge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <HudContainer variant="default" className="p-4">
            <h3 className="text-sm font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground mb-4">Basic Line Chart</h3>
            <HudLineChart
              data={timeSeriesData}
              series={[
                { dataKey: "series1", name: "Primary", color: HUD_COLORS.primary },
                { dataKey: "series2", name: "Secondary", color: HUD_COLORS.secondary, strokeDasharray: "5 5" },
              ]}
              xAxisKey="date"
              height={250}
            />
          </HudContainer>

          <HudContainer variant="default" className="p-4">
            <h3 className="text-sm font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground mb-4">Line Chart with Glow</h3>
            <HudLineChart
              data={timeSeriesData}
              series={[{ dataKey: "series1", name: "Signal", color: HUD_COLORS.success }]}
              xAxisKey="date"
              height={250}
              glowEffect
              showDots={false}
            />
          </HudContainer>
        </div>
      </section>

      {/* Bar Charts */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground">Bar Charts</h2>
          <HudBadge variant="outline">Categorical</HudBadge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <HudContainer variant="default" className="p-4">
            <h3 className="text-sm font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground mb-4">Vertical Bar Chart</h3>
            <HudBarChart
              data={categoricalData}
              series={[{ dataKey: "series1", name: "Value", fill: HUD_COLORS.primary }]}
              xAxisKey="category"
              height={250}
            />
          </HudContainer>

          <HudContainer variant="default" className="p-4">
            <h3 className="text-sm font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground mb-4">Horizontal Bar Chart</h3>
            <HudBarChart
              data={categoricalData}
              series={[{ dataKey: "series1", name: "Value", fill: HUD_COLORS.accent }]}
              xAxisKey="category"
              height={250}
              orientation="horizontal"
              glowEffect
            />
          </HudContainer>
        </div>
      </section>

      {/* Area Charts */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground">Area Charts</h2>
          <HudBadge variant="outline">Filled</HudBadge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <HudContainer variant="default" className="p-4">
            <h3 className="text-sm font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground mb-4">Single Area Chart</h3>
            <HudAreaChart
              data={timeSeriesData}
              series={[{ dataKey: "series1", name: "Activity", color: HUD_COLORS.primary }]}
              xAxisKey="date"
              height={250}
            />
          </HudContainer>

          <HudContainer variant="default" className="p-4">
            <h3 className="text-sm font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground mb-4">Stacked Area Chart</h3>
            <HudAreaChart
              data={timeSeriesData}
              series={[
                { dataKey: "series1", name: "Primary", color: HUD_COLORS.primary },
                { dataKey: "series2", name: "Secondary", color: HUD_COLORS.secondary },
              ]}
              xAxisKey="date"
              height={250}
              stacked
              glowEffect
            />
          </HudContainer>
        </div>
      </section>

      {/* Radar & Radial Charts */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground">Radar & Radial Charts</h2>
          <HudBadge variant="outline">Circular</HudBadge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <HudContainer variant="default" className="p-4">
            <h3 className="text-sm font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground mb-4">Radar Chart</h3>
            <HudRadarChart
              data={radarData}
              series={[{ dataKey: "value", name: "Stats", color: HUD_COLORS.success }]}
              angleKey="category"
              size={300}
              glowEffect
            />
          </HudContainer>

          <HudContainer variant="default" className="p-4">
            <h3 className="text-sm font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground mb-4">Radial Bar Chart</h3>
            <HudRadialChart data={radialData} dataKey="value" size={300} glowEffect />
          </HudContainer>
        </div>
      </section>

      {/* Composite Charts */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground">Composite Charts</h2>
          <HudBadge variant="outline" className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] bg-accent border border-border uppercase">Mixed Types</HudBadge>
        </div>

        <HudContainer variant="panel" className="p-6">
          <h3 className="text-sm font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground mb-4">Combined Line, Bar, and Area</h3>
          <HudCompositeChart
            data={timeSeriesData}
            areas={[{ dataKey: "series2", name: "Background", color: HUD_COLORS.secondary, opacity: 0.1 }]}
            lines={[{ dataKey: "series1", name: "Trend", color: HUD_COLORS.success, strokeWidth: 3 }]}
            xAxisKey="date"
            height={350}
            glowEffect
            showLegend
          />
        </HudContainer>
      </section>

      {/* Usage Guide */}
      <section className="space-y-4">
        <h2 className="text-xl font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground">Usage Guide</h2>
        <HudContainer variant="default" className="p-6 space-y-4">
          <div>
            <h3 className="text-sm font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground mb-2">Headless Architecture</h3>
            <p className="text-xs text-foreground-secondary font-mono tracking-[-0.03em]">
              All chart components are built on headless principles, separating data transformation logic from
              presentation. Use the utilities in <code className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px]">lib/chart-utils.ts</code> for data
              manipulation.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground mb-2">Customization</h3>
            <p className="text-xs text-foreground-secondary font-mono tracking-[-0.03em]">
              Every chart accepts series configuration with custom colors, stroke widths, dash patterns, and opacity.
              Enable <code className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px]">glowEffect</code> for enhanced HUD aesthetics.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground mb-2">Composability</h3>
            <p className="text-xs text-foreground-secondary font-mono tracking-[-0.03em]">
              Charts integrate seamlessly with HudContainer variants and can be combined with other SauceUI components
              to build complex dashboards and data visualization interfaces. Use HudCompositeChart to mix multiple chart
              types.
            </p>
          </div>
        </HudContainer>
      </section>
    </div>
  )
}
