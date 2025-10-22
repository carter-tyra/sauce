"use client"

import {
  HudMessage,
  HudMessageAvatar,
  HudMessageContent,
} from "@/registry/sauce/ui/hud-ai-message"

export default function AiMessageDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudMessage from="user">
        <HudMessageAvatar src="/placeholder.svg" name="User" />
        <HudMessageContent className="font-sauce">
          What is the current system status?
        </HudMessageContent>
      </HudMessage>

      <HudMessage from="assistant">
        <HudMessageAvatar src="/placeholder.svg" name="AI" />
        <HudMessageContent className="font-sauce">
          All systems are operational. CPU usage at 45%, memory at 62%.
        </HudMessageContent>
      </HudMessage>
    </div>
  )
}
