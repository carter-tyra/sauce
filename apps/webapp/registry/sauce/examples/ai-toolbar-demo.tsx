import { Pause, Play, Square } from "lucide-react"

import { HudToolbar } from "@/registry/sauce/ui/hud-ai-toolbar"
import { HudButton } from "@/registry/sauce/ui/hud-button"

export default function AiToolbarDemo() {
  return (
    <div className="flex items-center justify-center p-8">
      <HudToolbar>
        <HudButton variant="ghost" size="icon">
          <Play className="h-4 w-4" />
        </HudButton>
        <HudButton variant="ghost" size="icon">
          <Pause className="h-4 w-4" />
        </HudButton>
        <HudButton variant="ghost" size="icon">
          <Square className="h-4 w-4" />
        </HudButton>
      </HudToolbar>
    </div>
  )
}
