"use client"

import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import {
  HudCard,
  HudCardContent,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"
import { HudCommandPanel } from "@/registry/sauce/ui/hud-command-panel"
import { HudGrid } from "@/registry/sauce/ui/hud-grid"
import { HudProgress } from "@/registry/sauce/ui/hud-progress"
import { HudTerminal } from "@/registry/sauce/ui/hud-terminal"

export function CommandCenter() {
  return (
    <div className="bg-background min-h-screen p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="border-border flex items-center justify-between border-b pb-4">
          <div>
            <h1 className="text-foreground-secondary font-mono text-sm font-bold tracking-[-0.03em] uppercase">
              Command Center
            </h1>
            <p className="text-foreground-secondary mt-1 font-mono text-xs uppercase">
              Central Operations Control
            </p>
          </div>
          <div className="flex gap-2">
            <HudBadge
              variant="default"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              Systems Online
            </HudBadge>
            <HudBadge
              variant="outline"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              Secure Channel
            </HudBadge>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Side */}
          <div className="space-y-6">
            <HudCommandPanel
              title="Primary Controls"
              columns={3}
              commands={[
                {
                  id: "scan",
                  label: "Scan",
                  description: "Area scan",
                  icon: "◉",
                },
                {
                  id: "lock",
                  label: "Lock",
                  description: "Target lock",
                  icon: "⊕",
                },
                {
                  id: "engage",
                  label: "Engage",
                  description: "Begin ops",
                  icon: "▶",
                },
                {
                  id: "shield",
                  label: "Shield",
                  description: "Toggle shield",
                  icon: "◈",
                },
                {
                  id: "cloak",
                  label: "Cloak",
                  description: "Stealth mode",
                  icon: "◐",
                },
                {
                  id: "comms",
                  label: "Comms",
                  description: "Open channel",
                  icon: "◎",
                },
              ]}
              onCommand={(id) => console.log("Command:", id)}
            />

            <HudCard>
              <HudCardHeader>
                <HudCardTitle className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                  System Resources
                </HudCardTitle>
              </HudCardHeader>
              <HudCardContent className="space-y-4">
                <HudProgress
                  value={67}
                  showValue
                  showLabel
                  label="CPU Usage"
                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                />
                <HudProgress
                  value={82}
                  showValue
                  showLabel
                  label="Memory"
                  variant="striped"
                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                />
                <HudProgress
                  value={45}
                  showValue
                  showLabel
                  label="Network"
                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                />
                <HudProgress
                  value={91}
                  showValue
                  showLabel
                  label="Storage"
                  variant="glow"
                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                />
              </HudCardContent>
            </HudCard>

            <HudCard>
              <HudCardHeader>
                <HudCardTitle className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                  Tactical Grid
                </HudCardTitle>
              </HudCardHeader>
              <HudCardContent className="flex justify-center">
                <HudGrid
                  rows={10}
                  cols={14}
                  cellSize={25}
                  showCoordinates
                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                />
              </HudCardContent>
            </HudCard>
          </div>

          {/* Right Side */}
          <div className="space-y-6">
            <HudCard>
              <HudCardHeader>
                <HudCardTitle className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                  System Terminal
                </HudCardTitle>
              </HudCardHeader>
              <HudCardContent>
                <HudTerminal
                  lines={[
                    {
                      type: "output",
                      content: "COMMAND CENTER v2.4.1 initialized",
                      timestamp: "18:20:01",
                    },
                    {
                      type: "output",
                      content: "Loading security protocols...",
                      timestamp: "18:20:02",
                    },
                    {
                      type: "success",
                      content: "Authentication successful",
                      timestamp: "18:20:03",
                    },
                    {
                      type: "input",
                      content: "status --all",
                      timestamp: "18:20:15",
                    },
                    {
                      type: "output",
                      content: "All systems operational",
                      timestamp: "18:20:15",
                    },
                    {
                      type: "output",
                      content: "Active connections: 12",
                      timestamp: "18:20:15",
                    },
                    {
                      type: "input",
                      content: "scan --range 5000",
                      timestamp: "18:20:42",
                    },
                    {
                      type: "output",
                      content: "Scanning sector... 8 objects detected",
                      timestamp: "18:20:43",
                    },
                    {
                      type: "error",
                      content: "Warning: Unknown signature detected",
                      timestamp: "18:20:44",
                    },
                  ]}
                  onCommand={(cmd) => console.log("Command:", cmd)}
                />
              </HudCardContent>
            </HudCard>

            <HudCommandPanel
              title="Emergency Protocols"
              columns={2}
              commands={[
                {
                  id: "lockdown",
                  label: "Lockdown",
                  description: "Secure facility",
                  icon: "⊠",
                  variant: "warning",
                },
                {
                  id: "evacuate",
                  label: "Evacuate",
                  description: "Emergency evac",
                  icon: "⚠",
                  variant: "warning",
                },
                {
                  id: "selfdestruct",
                  label: "Self Destruct",
                  description: "Initiate sequence",
                  icon: "✕",
                  variant: "destructive",
                },
                {
                  id: "override",
                  label: "Override",
                  description: "Manual control",
                  icon: "⊙",
                },
              ]}
              onCommand={(id) => console.log("Emergency:", id)}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
