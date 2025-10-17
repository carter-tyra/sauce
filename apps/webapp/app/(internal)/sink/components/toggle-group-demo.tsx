import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react"

import {
  HudToggleGroup,
  HudToggleGroupItem,
} from "@/registry/sauce/ui/hud-toggle-group"

export function ToggleGroupDemo() {
  return (
    <div className="flex flex-wrap items-start gap-4">
      <HudToggleGroup type="multiple">
        <HudToggleGroupItem value="bold" aria-label="Toggle bold">
          <BoldIcon />
        </HudToggleGroupItem>
        <HudToggleGroupItem value="italic" aria-label="Toggle italic">
          <ItalicIcon />
        </HudToggleGroupItem>
        <HudToggleGroupItem
          value="strikethrough"
          aria-label="Toggle strikethrough"
        >
          <UnderlineIcon />
        </HudToggleGroupItem>
      </HudToggleGroup>
      <HudToggleGroup
        variant="outline"
        type="single"
        defaultValue="all"
        className="*:data-[slot=hud-toggle-group-item]:w-20"
      >
        <HudToggleGroupItem value="all" aria-label="Toggle all">
          All
        </HudToggleGroupItem>
        <HudToggleGroupItem value="missed" aria-label="Toggle missed">
          Missed
        </HudToggleGroupItem>
      </HudToggleGroup>

      <HudToggleGroup
        variant="outline"
        type="single"
        size="sm"
        defaultValue="last-24-hours"
        className="*:data-[slot=hud-toggle-group-item]:px-3"
      >
        <HudToggleGroupItem
          value="last-24-hours"
          aria-label="Toggle last 24 hours"
        >
          Last 24 hours
        </HudToggleGroupItem>
        <HudToggleGroupItem value="last-7-days" aria-label="Toggle last 7 days">
          Last 7 days
        </HudToggleGroupItem>
      </HudToggleGroup>

      <HudToggleGroup
        type="single"
        size="sm"
        defaultValue="last-24-hours"
        className="*:data-[slot=hud-toggle-group-item]:px-3"
      >
        <HudToggleGroupItem
          value="last-24-hours"
          aria-label="Toggle last 24 hours"
        >
          Last 24 hours
        </HudToggleGroupItem>
        <HudToggleGroupItem value="last-7-days" aria-label="Toggle last 7 days">
          Last 7 days
        </HudToggleGroupItem>
      </HudToggleGroup>
    </div>
  )
}
