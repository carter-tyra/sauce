"use client"

import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import {
  HudCard,
  HudCardContent,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"
import { HudDataPanel } from "@/registry/sauce/ui/hud-data-panel"
import { HudMeter } from "@/registry/sauce/ui/hud-meter"
import { HudWaveform } from "@/registry/sauce/ui/hud-waveform"
import { HudWireframe } from "@/registry/sauce/ui/hud-wireframe"

const SIGNAL_SAMPLE = Array.from({ length: 40 }, (_, index) => {
  const base = (Math.sin(index * 0.35) + 1) / 2
  const mod = (Math.sin(index * 0.12) + 1) / 2
  return Number((0.4 * base + 0.6 * mod).toFixed(4))
})

export function DataAnalysisPanel() {
  return (
    <div className="bg-background min-h-screen p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="border-border border-b pb-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-foreground-secondary font-mono text-sm font-bold tracking-[-0.03em] uppercase">
                Data Analysis
              </h1>
              <p className="text-foreground-secondary mt-1 font-mono text-xs uppercase">
                Real-time metrics and visualization
              </p>
            </div>
            <div className="flex gap-2">
              <HudBadge
                variant="default"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                Live
              </HudBadge>
              <HudBadge
                variant="outline"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                3475853
              </HudBadge>
            </div>
          </div>
        </div>

        {/* Top Row - Meters */}
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          <HudCard>
            <HudCardContent className="flex justify-center py-6">
              <HudMeter
                value={54}
                label="Load A"
                unit="%"
                variant="circular"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              />
            </HudCardContent>
          </HudCard>

          <HudCard>
            <HudCardContent className="flex justify-center py-6">
              <HudMeter
                value={90}
                label="Load B"
                unit="%"
                variant="circular"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              />
            </HudCardContent>
          </HudCard>

          <HudCard>
            <HudCardContent className="flex justify-center py-6">
              <HudMeter
                value={76}
                label="Load C"
                unit="%"
                variant="circular"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              />
            </HudCardContent>
          </HudCard>

          <HudCard>
            <HudCardContent className="flex justify-center py-6">
              <HudMeter
                value={40}
                label="Load D"
                unit="%"
                variant="circular"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              />
            </HudCardContent>
          </HudCard>
        </div>

        {/* Middle Row - Waveforms */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                Signal A - 3475853
              </HudCardTitle>
            </HudCardHeader>
            <HudCardContent>
              <HudWaveform
                height={80}
                bars={40}
                animated={false}
                data={SIGNAL_SAMPLE}
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              />
            </HudCardContent>
          </HudCard>

          <HudCard>
            <HudCardHeader>
              <HudCardTitle className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                Signal B - 3475853
              </HudCardTitle>
            </HudCardHeader>
            <HudCardContent>
              <HudWaveform
                height={80}
                bars={40}
                animated={false}
                data={SIGNAL_SAMPLE}
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              />
            </HudCardContent>
          </HudCard>

          <HudCard>
            <HudCardHeader>
              <HudCardTitle className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                Signal C - 3475853
              </HudCardTitle>
            </HudCardHeader>
            <HudCardContent>
              <HudWaveform
                height={80}
                bars={40}
                animated={false}
                data={SIGNAL_SAMPLE}
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              />
            </HudCardContent>
          </HudCard>
        </div>

        {/* Bottom Row - Data Panels and Wireframe */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="space-y-6">
            <HudDataPanel
              title="Performance Metrics"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              columns={2}
              fields={[
                {
                  label: "Throughput",
                  value: 1247,
                  unit: "MB/s",
                  status: "success",
                },
                { label: "Latency", value: 12, unit: "ms", status: "normal" },
                {
                  label: "Error Rate",
                  value: 0.02,
                  unit: "%",
                  status: "success",
                },
                { label: "Uptime", value: 99.98, unit: "%", status: "success" },
                { label: "Connections", value: 8432, status: "normal" },
                { label: "Queue Size", value: 234, status: "warning" },
              ]}
            />

            <HudDataPanel
              title="System Health"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              columns={2}
              fields={[
                { label: "CPU Temp", value: 68, unit: "°C", status: "normal" },
                { label: "GPU Temp", value: 72, unit: "°C", status: "normal" },
                {
                  label: "Fan Speed",
                  value: 2400,
                  unit: "RPM",
                  status: "normal",
                },
                { label: "Voltage", value: 12.1, unit: "V", status: "normal" },
              ]}
            />
          </div>

          <HudCard>
            <HudCardHeader>
              <HudCardTitle className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                3D Visualization
              </HudCardTitle>
            </HudCardHeader>
            <HudCardContent className="flex min-h-[400px] items-center justify-center">
              <HudWireframe
                variant="terrain"
                size={300}
                animated
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              />
            </HudCardContent>
          </HudCard>
        </div>
      </div>
    </div>
  )
}
