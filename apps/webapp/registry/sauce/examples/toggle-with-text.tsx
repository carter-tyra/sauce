import { Italic } from "lucide-react"

import { Toggle } from "@/registry/sauce/ui/hud-toggle"

export default function ToggleWithText() {
  return (
    <Toggle aria-label="Toggle italic">
      <Italic />
      Italic
    </Toggle>
  )
}
