import { Italic } from "lucide-react"

import { HudToggle } from "@/registry/sauce/ui/hud-toggle"

export default function ToggleWithText() {
  return (
    <HudToggle aria-label="Toggle italic">
      <Italic className="text-foreground-secondary h-4 w-4" />
      <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
        Italic
      </span>
    </HudToggle>
  )
}
