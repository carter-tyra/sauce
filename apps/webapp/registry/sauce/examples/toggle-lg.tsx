import { Italic } from "lucide-react"

import { HudToggle } from "@/registry/sauce/ui/hud-toggle"

export default function ToggleLg() {
  return (
    <HudToggle size="lg" aria-label="Toggle italic">
      <Italic className="text-foreground-secondary h-4 w-4" />
    </HudToggle>
  )
}
