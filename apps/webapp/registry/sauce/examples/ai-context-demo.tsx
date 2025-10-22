"use client"

import {
  HudContext,
  HudContextContent,
  HudContextContentBody,
  HudContextContentHeader,
  HudContextInputUsage,
  HudContextOutputUsage,
  HudContextTrigger,
} from "@/registry/sauce/ui/hud-ai-context"

export default function AiContextDemo() {
  return (
    <HudContext usedTokens={1250} maxTokens={4000}>
      <HudContextTrigger />
      <HudContextContent>
        <HudContextContentHeader />
        <HudContextContentBody>
          <HudContextInputUsage />
          <HudContextOutputUsage />
        </HudContextContentBody>
      </HudContextContent>
    </HudContext>
  )
}
