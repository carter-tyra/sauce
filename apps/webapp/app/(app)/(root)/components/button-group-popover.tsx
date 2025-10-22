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
    <HudButtonGroup className="border border-border">
      <HudButton variant="outline" size="sm" className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] bg-accent border border-border">
        <BotIcon className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px]" /> Copilot
      </HudButton>
      <HudPopover>
        <HudPopoverTrigger asChild>
          <HudButton variant="outline" size="icon" aria-label="Open Popover" className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] bg-accent border border-border">
            <ChevronDownIcon className="text-foreground/90" />
          </HudButton>
        </HudPopoverTrigger>
        <HudPopoverContent align="end" className="p-0 text-sm">
          <div className="px-4 py-3">
            <div className="text-primary/90 font-mono tracking-[-0.03em] text-[12px]">Agent Tasks</div>
          </div>
          <HudSeparator />
          <div className="p-4 *:[p:not(:last-child)]:mb-2">
            <HudTextarea
              placeholder="Describe your task in natural language."
              className="mb-4 resize-none placeholder:text-foreground-secondary font-mono placeholder:text-[11px] placeholder:tracking-[-0.03em] text-[11px]"
            />
            <p className="text-primary/90 font-mono tracking-[-0.03em] text-xs">Start a new task with Copilot</p>
            <p className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px]">
              Describe your task in natural language. Copilot will work in the
              background and open a pull request for your review.
            </p>
          </div>
        </HudPopoverContent>
      </HudPopover>
    </HudButtonGroup>
  )
}