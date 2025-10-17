"use client"

import { MissionControlDashboard } from "@/registry/sauce/blocks/mission-control-dashboard"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import Link from "next/link"

export default function MissionControlPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-20 left-4 z-50">
        <Link href="/blocks">
          <HudButton variant="outline">← Back to Blocks</HudButton>
        </Link>
      </div>
      <MissionControlDashboard />
    </div>
  )
}
