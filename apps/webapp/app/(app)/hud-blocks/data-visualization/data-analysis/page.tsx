"use client"

import { DataAnalysisPanel } from "@/registry/sauce/blocks/data-analysis-panel"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import Link from "next/link"

export default function DataAnalysisPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-20 left-4 z-50">
        <Link href="/blocks">
          <HudButton variant="outline">← Back to Blocks</HudButton>
        </Link>
      </div>
      <DataAnalysisPanel />
    </div>
  )
}
