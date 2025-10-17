"use client"

import Link from "next/link"
import { HudCard, HudCardContent, HudCardHeader, HudCardTitle } from "@/registry/sauce/ui/hud-card"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"

export default function BlocksPage() {
  const blockCategories = [
    {
      name: "Dashboards",
      slug: "dashboards",
      description: "Complete dashboard layouts for data visualization and monitoring",
      blocks: [
        {
          name: "Premium AI Agent",
          slug: "premium-ai-agent-dashboard",
          description: "Sophisticated AI agent monitoring with real-time analytics and performance metrics",
          preview: "◆",
        },
        {
          name: "Agent Data Overview",
          slug: "agent-data-overview",
          description: "Intelligence dashboard with agent tracking, activity logs, and encrypted communications",
          preview: "◉",
        },
        {
          name: "Intelligence Operations",
          slug: "intelligence-operations",
          description: "Global operations dashboard with world map, regional tracking, and mission management",
          preview: "⊕",
        },
        {
          name: "Mission Analytics",
          slug: "mission-analytics",
          description: "Real-time mission analytics with charts, performance metrics, and activity feeds",
          preview: "◈",
        },
        {
          name: "Mission Control",
          slug: "mission-control",
          description: "Real-time mission monitoring with radar, telemetry, and system status",
          preview: "⊞",
        },
      ],
    },
    {
      name: "Control Panels",
      slug: "control-panels",
      description: "Interactive control interfaces for system management",
      blocks: [
        {
          name: "Command Center",
          slug: "command-center",
          description: "Central operations control with command panels and tactical grid",
          preview: "⊞",
        },
      ],
    },
    {
      name: "Data Visualization",
      slug: "data-visualization",
      description: "Components for displaying complex data and analytics",
      blocks: [
        {
          name: "Data Analysis Panel",
          slug: "data-analysis",
          description: "Real-time data visualization with meters, waveforms, and 3D wireframes",
          preview: "◈",
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="border-b border-border pb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-mono font-bold uppercase tracking-wider">SauceUI Blocks</h1>
              <p className="text-muted-foreground mt-2">
                Pre-built component compositions ready to use in your projects
              </p>
            </div>
            <HudBadge variant="outline">
              {blockCategories.reduce((acc, cat) => acc + cat.blocks.length, 0)} Blocks
            </HudBadge>
          </div>
        </div>

        {/* Categories */}
        {blockCategories.map((category) => (
          <div key={category.slug} className="space-y-4">
            <div className="border-l-2 border-foreground pl-4">
              <h2 className="text-2xl font-mono font-bold uppercase tracking-wider">{category.name}</h2>
              <p className="text-sm text-muted-foreground mt-1">{category.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.blocks.map((block) => (
                <HudCard key={block.slug} className="hover:border-foreground transition-colors">
                  <HudCardHeader>
                    <HudCardTitle>{block.name}</HudCardTitle>
                  </HudCardHeader>
                  <HudCardContent className="space-y-4">
                    <div className="aspect-video bg-muted/20 border border-border flex items-center justify-center">
                      <span className="text-6xl">{block.preview}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{block.description}</p>
                    <Link href={`/blocks/${category.slug}/${block.slug}`}>
                      <HudButton className="w-full" corners="all">
                        View Block
                      </HudButton>
                    </Link>
                  </HudCardContent>
                </HudCard>
              ))}
            </div>
          </div>
        ))}

        {/* Info Card */}
        <HudCard>
          <HudCardHeader>
            <HudCardTitle>About Blocks</HudCardTitle>
          </HudCardHeader>
          <HudCardContent className="space-y-4 text-sm">
            <p>
              Blocks are pre-built, production-ready component compositions that demonstrate how to use SauceUI
              components together to create complete interfaces.
            </p>
            <div className="space-y-2">
              <h3 className="font-bold uppercase text-xs">Features:</h3>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                <li>Fully responsive layouts optimized for all screen sizes</li>
                <li>Composable architecture for easy customization</li>
                <li>Consistent HUD-inspired monochromatic aesthetic</li>
                <li>Built with React 19, Tailwind CSS v4, and Next.js</li>
                <li>Copy-paste ready code with TypeScript support</li>
              </ul>
            </div>
          </HudCardContent>
        </HudCard>
      </div>
    </div>
  )
}
