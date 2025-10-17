import { Italic } from "lucide-react"

import { Toggle } from "@/registry/sauce/ui/hud-toggle"

export default function ToggleLg() {
  return (
    <Toggle size="lg" aria-label="Toggle italic">
      <Italic />
    </Toggle>
  )
}
