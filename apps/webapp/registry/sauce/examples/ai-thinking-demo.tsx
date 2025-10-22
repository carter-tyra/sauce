import { HudAiThinking } from "@/registry/sauce/ui/hud-ai-thinking"

export default function AiThinkingDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudAiThinking
        variant="dots"
        message="Processing request..."
        corners
        glow
      />
      <HudAiThinking variant="bars" message="Analyzing data..." icon="cpu" />
      <HudAiThinking variant="pulse" message="Computing..." icon="sparkles" />
      <HudAiThinking variant="scan" message="Scanning..." icon="brain" />
    </div>
  )
}
