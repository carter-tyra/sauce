import { Bold, Italic, Underline } from "lucide-react"

import {
  HudToggleGroup,
  HudToggleGroupItem,
} from "@/registry/sauce/ui/hud-toggle-group"

export default function ToggleGroupDemo() {
  return (
    <HudToggleGroup type="multiple" disabled>
      <HudToggleGroupItem value="bold" aria-label="Toggle bold">
        <Bold className="h-4 w-4" />
      </HudToggleGroupItem>
      <HudToggleGroupItem value="italic" aria-label="Toggle italic">
        <Italic className="h-4 w-4" />
      </HudToggleGroupItem>
      <HudToggleGroupItem
        value="strikethrough"
        aria-label="Toggle strikethrough"
      >
        <Underline className="h-4 w-4" />
      </HudToggleGroupItem>
    </HudToggleGroup>
  )
}
