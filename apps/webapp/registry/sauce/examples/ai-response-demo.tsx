import { HudResponse } from "@/registry/sauce/ui/hud-ai-response"

export default function AiResponseDemo() {
  const markdown = `# System Status

All systems are **operational**.

## Metrics
- CPU: 45%
- Memory: 62%
- Disk: 78%`

  return <HudResponse>{markdown}</HudResponse>
}
