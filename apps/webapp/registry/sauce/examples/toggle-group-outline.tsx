import { Bold, Italic, Underline } from "lucide-react"

import {
  HudToggleGroup,
  HudToggleGroupItem,
} from "@/registry/sauce/ui/hud-toggle-group"

export default function ToggleGroupDemo() {
  return (
    <HudToggleGroup type="multiple" variant="outline">
      <HudToggleGroupItem value="bold" aria-label="Toggle bold">
        <Bold className="text-foreground-secondary h-4 w-4" />
      </HudToggleGroupItem>
      <HudToggleGroupItem value="italic" aria-label="Toggle italic">
        <Italic className="text-foreground-secondary h-4 w-4" />
      </HudToggleGroupItem>
      <HudToggleGroupItem
        value="strikethrough"
        aria-label="Toggle strikethrough"
      >
        <Underline className="text-foreground-secondary h-4 w-4" />
      </HudToggleGroupItem>
    </HudToggleGroup>
  )
}
