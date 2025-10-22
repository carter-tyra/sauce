import { HudAiChat } from "@/registry/sauce/ui/hud-ai-chat"

export default function AiChatDemo() {
  const messages = [
    {
      id: "1",
      role: "user" as const,
      content: "What is the status of the system?",
      timestamp: new Date(Date.now() - 60000),
    },
    {
      id: "2",
      role: "assistant" as const,
      content: "All systems operational. CPU usage at 45%, memory at 62%.",
      timestamp: new Date(Date.now() - 30000),
    },
    {
      id: "3",
      role: "user" as const,
      content: "Run diagnostic scan",
      timestamp: new Date(),
    },
  ]

  return (
    <HudAiChat
      messages={messages}
      placeholder="Enter command..."
      maxHeight="400px"
      showTimestamps
      corners
      className="font-sauce"
    />
  )
}
