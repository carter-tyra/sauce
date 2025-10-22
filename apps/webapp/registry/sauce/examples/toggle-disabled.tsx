import { Underline } from "lucide-react"

import { HudToggle } from "@/registry/sauce/ui/hud-toggle"

export default function ToggleDisabled() {
  return (
    <HudToggle aria-label="Toggle italic" disabled>
      <Underline className="h-4 w-4" />
    </HudToggle>
  )
}
