import { BoldIcon, BookmarkIcon, ItalicIcon, UnderlineIcon } from "lucide-react"

import { HudToggle } from "@/registry/sauce/ui/hud-toggle"

export function ToggleDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <HudToggle aria-label="Toggle italic">
        <BoldIcon />
      </HudToggle>
      <HudToggle aria-label="Toggle italic" variant="default">
        <UnderlineIcon />
      </HudToggle>
      <HudToggle aria-label="Toggle italic" variant="default" disabled>
        Disabled
      </HudToggle>
      <HudToggle variant="outline" aria-label="Toggle italic">
        <ItalicIcon />
        Italic
      </HudToggle>
      <HudToggle
        aria-label="Toggle book"
        className="data-[state=on]:[&_svg]:fill-accent-foreground"
      >
        <BookmarkIcon />
      </HudToggle>
      <HudToggle variant="outline" aria-label="Toggle italic" size="sm">
        Small
      </HudToggle>
      <HudToggle variant="outline" aria-label="Toggle italic" size="lg">
        Large
      </HudToggle>
    </div>
  )
}
