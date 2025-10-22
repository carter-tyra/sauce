"use client"

import {
  OpenIn,
  OpenInChatGPT,
  OpenInClaude,
  OpenInContent,
  OpenInCursor,
  OpenInTrigger,
} from "@/registry/sauce/ui/hud-ai-open-in-chat"
import { HudButton } from "@/registry/sauce/ui/hud-button"

export default function AiOpenInChatDemo() {
  return (
    <OpenIn query="Explain this code">
      <OpenInTrigger asChild>
        <HudButton variant="outline">Open in...</HudButton>
      </OpenInTrigger>
      <OpenInContent>
        <OpenInChatGPT />
        <OpenInClaude />
        <OpenInCursor />
      </OpenInContent>
    </OpenIn>
  )
}
