import { HudAiStreamingText } from "@/registry/sauce/ui/hud-ai-streaming-text"

export default function AiStreamingTextDemo() {
  return (
    <HudAiStreamingText
      text="System initialized. Running diagnostics... All systems operational."
      speed={30}
      showCursor
    />
  )
}
