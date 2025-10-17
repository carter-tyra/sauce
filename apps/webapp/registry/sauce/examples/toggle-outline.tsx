import { Italic } from "lucide-react"

import { Toggle } from "@/registry/sauce/ui/hud-toggle"

export default function ToggleOutline() {
  return (
    <Toggle variant="outline" aria-label="Toggle italic">
      <Italic />
    </Toggle>
  )
}
