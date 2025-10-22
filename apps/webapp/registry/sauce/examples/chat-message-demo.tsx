import { HudChatMessage } from "@/registry/sauce/ui/hud-chat-message"

export default function ChatMessageDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudChatMessage
        role="user"
        content="Hello! How can I help you today?"
        timestamp="10:30 AM"
        corners
      />
      <HudChatMessage
        role="assistant"
        content="I'd be happy to help! What do you need assistance with?"
        timestamp="10:31 AM"
        glow
      />
      <HudChatMessage
        role="system"
        content="Connection established"
        timestamp="10:29 AM"
      />
    </div>
  )
}
