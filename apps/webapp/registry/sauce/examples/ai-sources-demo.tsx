"use client"

import {
  Source,
  Sources,
  SourcesContent,
  SourcesTrigger,
} from "@/registry/sauce/ui/hud-ai-sources"
import { HudCollapsible } from "@/registry/sauce/ui/hud-collapsible"

export default function AiSourcesDemo() {
  return (
    <Sources>
      <HudCollapsible>
        <SourcesTrigger count={3}>View Sources</SourcesTrigger>
        <SourcesContent>
          <Source href="#" title="Documentation - System Architecture" />
          <Source href="#" title="API Reference - Authentication" />
          <Source href="#" title="Best Practices Guide" />
        </SourcesContent>
      </HudCollapsible>
    </Sources>
  )
}
