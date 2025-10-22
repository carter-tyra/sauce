import { Bold } from "lucide-react"

import { HudToggle } from "@/registry/sauce/ui/hud-toggle"

export default function ToggleDemo() {
  return (
    <HudToggle aria-label="Toggle italic">
      <Bold className="text-foreground-secondary h-4 w-4" />
    </HudToggle>
  )
}
