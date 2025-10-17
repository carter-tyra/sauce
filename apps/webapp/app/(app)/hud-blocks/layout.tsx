"use client"

import type React from "react"

import { BlocksNav } from "@/components/sauce/blocks-nav"
import { AgentDataOverview } from "@/registry/sauce/blocks/agent-data-overview"
import { MissionControlDashboard } from "@/registry/sauce/blocks/mission-control-dashboard"
import { CommandCenter } from "@/registry/sauce/blocks/command-center"
import { DataAnalysisPanel } from "@/registry/sauce/blocks/data-analysis-panel"
import { MissionAnalyticsDashboard } from "@/registry/sauce/blocks/mission-analytics-dashboard"
import { IntelligenceOperationsDashboard } from "@/registry/sauce/blocks/intelligence-operations-dashboard"
import { PremiumAIAgentDashboard } from "@/registry/sauce/blocks/premium-ai-agent-dashboard"

const blockCategories = [
  {
    name: "Dashboards",
    slug: "dashboards",
    description: "Complete dashboard layouts for data visualization and monitoring",
    blocks: [
      {
        name: "Agent Data Overview",
        slug: "agent-data-overview",
        description: "Intelligence dashboard with agent tracking",
        component: AgentDataOverview,
      },
      {
        name: "Intelligence Operations",
        slug: "intelligence-operations",
        description: "Global operations dashboard with world map tracking",
        component: IntelligenceOperationsDashboard,
      },
      {
        name: "Mission Analytics",
        slug: "mission-analytics",
        description: "Real-time mission analytics dashboard",
        component: MissionAnalyticsDashboard,
      },
      {
        name: "Mission Control",
        slug: "mission-control",
        description: "Real-time mission monitoring dashboard",
        component: MissionControlDashboard,
      },
      {
        name: "Premium AI Agent",
        slug: "premium-ai-agent",
        description: "Real-time premium AI agent dashboard",
        component: PremiumAIAgentDashboard,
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
        description: "Central operations control interface",
        component: CommandCenter,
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
        description: "Real-time data visualization panel",
        component: DataAnalysisPanel,
      },
    ],
  },
]

export default function BlocksLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-border bg-background/50 backdrop-blur-sm p-6 sticky top-[57px] h-[calc(100vh-57px)] overflow-y-auto">
        <BlocksNav categories={blockCategories} />
      </aside>

      {/* Main Content */}
      <main className="flex-1">{children}</main>
    </div>
  )
}
