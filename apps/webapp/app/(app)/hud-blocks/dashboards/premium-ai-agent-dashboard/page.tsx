"use client"

import { PremiumAIAgentDashboard } from "@/registry/sauce/blocks/premium-ai-agent-dashboard"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import Link from "next/link"

export default function PremiumAIAgentPage() {
  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-[1800px] mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link href="/blocks">
            <HudButton variant="outline">← Back to Blocks</HudButton>
          </Link>
          <div className="text-sm text-muted-foreground">Dashboards / Premium AI Agent</div>
        </div>
        {/* </CHANGE> */}

        <PremiumAIAgentDashboard />
        {/* </CHANGE> */}

        <div className="border-t border-border pt-6 space-y-4">
          <h2 className="text-xl font-mono font-bold uppercase">About This Dashboard</h2>
          <p className="text-sm text-muted-foreground max-w-3xl">
            The Premium AI Agent Dashboard is a sophisticated monitoring interface for AI agent performance and
            analytics. It features real-time metrics, interactive charts, agent status monitoring, and activity feeds.
            Built with motion/react for smooth animations and designed with a clean monochromatic aesthetic inspired by
            modern SaaS platforms.
          </p>
          <div className="flex gap-4">
            <HudButton variant="outline" size="sm">
              View Code
            </HudButton>
            <HudButton variant="outline" size="sm">
              Copy Component
            </HudButton>
            <HudButton variant="hud" size="sm">
              Purchase Template
            </HudButton>
          </div>
        </div>
        {/* </CHANGE> */}
      </div>
    </div>
  )
}
