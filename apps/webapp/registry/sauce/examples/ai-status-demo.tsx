import { HudAiStatus } from "@/registry/sauce/ui/hud-ai-status"

export default function AiStatusDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudAiStatus status="online" label="AI Online" />
      <HudAiStatus status="processing" label="Processing" showPulse />
      <HudAiStatus status="idle" label="Idle" />
      <HudAiStatus status="error" label="Error" />
      <HudAiStatus status="offline" label="Offline" />
    </div>
  )
}
