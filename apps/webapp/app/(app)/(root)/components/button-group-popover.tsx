import { BotIcon, ChevronDownIcon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudButtonGroup } from "@/registry/sauce/ui/hud-button-group"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"
import { HudSeparator } from "@/registry/sauce/ui/hud-separator"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"

export function ButtonGroupPopover() {
  return (
    <HudButtonGroup>
      <HudButton variant="outline" size="sm">
        <BotIcon /> Copilot
      </HudButton>
      <HudPopover>
        <HudPopoverTrigger asChild>
          <HudButton variant="outline" size="icon-sm" aria-label="Open Popover">
            <ChevronDownIcon />
          </HudButton>
        </HudPopoverTrigger>
        <HudPopoverContent align="end" className="p-0 text-sm">
          <div className="px-4 py-3">
            <div className="text-sm font-medium">Agent Tasks</div>
          </div>
          <HudSeparator />
          <div className="p-4 text-sm *:[p:not(:last-child)]:mb-2">
            <HudTextarea
              placeholder="Describe your task in natural language."
              className="mb-4 resize-none"
            />
            <p className="font-medium">Start a new task with Copilot</p>
            <p className="text-muted-foreground">
              Describe your task in natural language. Copilot will work in the
              background and open a pull request for your review.
            </p>
          </div>
        </HudPopoverContent>
      </HudPopover>
    </HudButtonGroup>
  )
}