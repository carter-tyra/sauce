"use client"

import {
  HudConversation,
  HudConversationContent,
} from "@/registry/sauce/ui/hud-ai-conversation"
import {
  HudMessage,
  HudMessageContent,
} from "@/registry/sauce/ui/hud-ai-message"

export default function AiConversationDemo() {
  return (
    <HudConversation className="h-[400px]">
      <HudConversationContent>
        <HudMessage from="user" className="bg-accent">
          <HudMessageContent className="font-sauce">
            Hello, AI assistant!
          </HudMessageContent>
        </HudMessage>
        <HudMessage from="assistant">
          <HudMessageContent className="font-sauce">
            Hello! How can I assist you today?
          </HudMessageContent>
        </HudMessage>
      </HudConversationContent>
    </HudConversation>
  )
}
