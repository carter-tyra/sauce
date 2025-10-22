import { HudAiTokenUsage } from "@/registry/sauce/ui/hud-ai-token-usage"

export default function AiTokenUsageDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudAiTokenUsage used={750} limit={1000} variant="bar" corners glow />
      <HudAiTokenUsage used={3200} limit={4000} variant="circular" />
      <HudAiTokenUsage used={1500} limit={2000} variant="compact" />
    </div>
  )
}
