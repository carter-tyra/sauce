"use client"

import { AgentDataOverview } from "@/registry/sauce/blocks/agent-data-overview"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import Link from "next/link"

export default function AgentDataOverviewPage() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* Back Button */}
        <div className="flex items-center justify-between">
          <Link href="/blocks">
            <HudButton variant="outline">← Back to Blocks</HudButton>
          </Link>
          <div className="text-sm text-muted-foreground">Dashboards / Agent Data Overview</div>
        </div>

        {/* Block */}
        <AgentDataOverview />

        {/* Info */}
        <div className="border-t border-border pt-6 space-y-4">
          <h2 className="text-xl font-mono font-bold uppercase">About This Block</h2>
          <p className="text-sm text-muted-foreground max-w-3xl">
            The Agent Data Overview block is a comprehensive intelligence dashboard that displays agent allocation,
            activity logs, mission statistics, and encrypted communications. It features a three-column layout with
            scrollable agent lists, real-time activity feeds, interactive charts, and a terminal-style chat interface
            with 3D wireframe visualization.
          </p>
          <div className="flex gap-4">
            <HudButton variant="outline" size="sm">
              View Code
            </HudButton>
            <HudButton variant="outline" size="sm">
              Copy Component
            </HudButton>
          </div>
        </div>
      </div>
    </div>
  )
}
