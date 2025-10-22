"use client"

import * as React from "react"

import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import {
  HudCard,
  HudCardContent,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"
import { HudDataPanel } from "@/registry/sauce/ui/hud-data-panel"
import { HudMeter } from "@/registry/sauce/ui/hud-meter"
import { HudReticle } from "@/registry/sauce/ui/hud-reticle"
import { HudScanner } from "@/registry/sauce/ui/hud-scanner"
import { HudStatusBar } from "@/registry/sauce/ui/hud-status-bar"
import { HudWaveform } from "@/registry/sauce/ui/hud-waveform"

export function MissionControlDashboard() {
  const waveformSample = React.useMemo(
    () =>
      Array.from({ length: 50 }, (_, index) => {
        const base = (Math.sin(index * 0.21) + 1) / 2
        const mod = (Math.cos(index * 0.08) + 1) / 2
        return Number((0.5 * base + 0.5 * mod).toFixed(4))
      }),
    []
  )

  return (
    <div className="bg-background min-h-screen space-y-4 p-6">
      {/* Top Status Bar */}
      <HudStatusBar
        position="top"
        items={[
          { label: "Mission", value: "ROVER-01", status: "success" },
          { label: "Time", value: "18:25:33", status: "normal" },
          { label: "Uplink", value: "Active", status: "success" },
          { label: "Fuel", value: "34%", status: "critical" },
        ]}
      />

      {/* Main Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Left Column */}
        <div className="space-y-4">
          <HudCard>
            <HudCardHeader>
              <div className="flex items-center justify-between">
                <HudCardTitle className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                  System Status
                </HudCardTitle>
                <HudBadge
                  variant="default"
                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                >
                  Online
                </HudBadge>
              </div>
            </HudCardHeader>
            <HudCardContent>
              <div className="space-y-4">
                <HudMeter
                  value={78}
                  label="Power"
                  unit="%"
                  segments={10}
                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                />
                <HudMeter
                  value={45}
                  label="Shields"
                  unit="%"
                  segments={10}
                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                />
                <HudMeter
                  value={92}
                  label="Oxygen"
                  unit="%"
                  segments={10}
                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                />
              </div>
            </HudCardContent>
          </HudCard>

          <HudDataPanel
            title="Telemetry"
            columns={1}
            fields={[
              { label: "Altitude", value: 12500, unit: "m", status: "normal" },
              { label: "Velocity", value: 850, unit: "km/h", status: "normal" },
              {
                label: "Temperature",
                value: -45,
                unit: "°C",
                status: "normal",
              },
              { label: "Pressure", value: 1.2, unit: "bar", status: "warning" },
            ]}
          />
        </div>

        {/* Center Column */}
        <div className="space-y-4">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                Radar Scanner
              </HudCardTitle>
            </HudCardHeader>
            <HudCardContent className="flex justify-center">
              <HudScanner
                size={280}
                scanning
                detected={[
                  { x: 25, y: 35, label: "OBJ-A" },
                  { x: 65, y: 20, label: "OBJ-B" },
                  { x: 45, y: 75, label: "OBJ-C" },
                  { x: 80, y: 60, label: "OBJ-D" },
                ]}
              />
            </HudCardContent>
          </HudCard>

          <HudCard>
            <HudCardHeader>
              <HudCardTitle className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                Audio Signal
              </HudCardTitle>
            </HudCardHeader>
            <HudCardContent>
              <HudWaveform
                height={100}
                bars={50}
                animated={false}
                data={waveformSample}
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              />
            </HudCardContent>
          </HudCard>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                Target Lock
              </HudCardTitle>
            </HudCardHeader>
            <HudCardContent className="flex justify-center">
              <HudReticle
                variant="target"
                size={120}
                animated
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              />
            </HudCardContent>
          </HudCard>

          <HudDataPanel
            title="Navigation"
            columns={1}
            fields={[
              { label: "Heading", value: 247, unit: "°", status: "normal" },
              { label: "Distance", value: 2847, unit: "km", status: "normal" },
              { label: "ETA", value: "03:24", unit: "hrs", status: "normal" },
              { label: "Waypoints", value: 12, status: "normal" },
            ]}
          />

          <HudCard>
            <HudCardHeader>
              <HudCardTitle className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                Core Systems
              </HudCardTitle>
            </HudCardHeader>
            <HudCardContent className="space-y-3">
              <div className="flex items-center justify-between font-mono text-sm">
                <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  PROPULSION
                </span>
                <HudBadge
                  variant="default"
                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                >
                  OK
                </HudBadge>
              </div>
              <div className="flex items-center justify-between font-mono text-sm">
                <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  NAVIGATION
                </span>
                <HudBadge
                  variant="default"
                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                >
                  OK
                </HudBadge>
              </div>
              <div className="flex items-center justify-between font-mono text-sm">
                <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  LIFE SUPPORT
                </span>
                <HudBadge
                  variant="default"
                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                >
                  WARN
                </HudBadge>
              </div>
              <div className="flex items-center justify-between font-mono text-sm">
                <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  WEAPONS
                </span>
                <HudBadge
                  variant="default"
                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                >
                  STANDBY
                </HudBadge>
              </div>
            </HudCardContent>
          </HudCard>
        </div>
      </div>

      {/* Bottom Status Bar */}
      <HudStatusBar
        position="bottom"
        items={[
          { label: "Crew", value: "4/4", status: "success" },
          { label: "Alerts", value: "2", status: "warning" },
          { label: "Comms", value: "Encrypted", status: "success" },
          { label: "Mode", value: "Combat", status: "normal" },
        ]}
      />
    </div>
  )
}
