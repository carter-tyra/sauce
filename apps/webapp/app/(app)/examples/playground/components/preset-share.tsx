import { Copy } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

export function PresetShare() {
  return (
    <HudPopover>
      <HudPopoverTrigger asChild>
        <HudButton variant="secondary">Share</HudButton>
      </HudPopoverTrigger>
      <HudPopoverContent align="end" className="flex w-[520px] flex-col gap-4">
        <div className="flex flex-col gap-1 text-center sm:text-left">
          <h3 className="text-lg font-semibold">Share preset</h3>
          <p className="text-muted-foreground text-sm">
            Anyone who has this link and an OpenAI account will be able to view
            this.
          </p>
        </div>
        <div className="relative flex-1">
          <HudLabel htmlFor="link" className="sr-only">
            Link
          </HudLabel>
          <HudInput
            id="link"
            defaultValue="https://platform.openai.com/playground/p/7bbKYQvsVkNmVb8NGcdUOLae?model=text-davinci-003"
            readOnly
            className="h-9 pr-10"
          />
          <HudButton
            type="submit"
            size="icon"
            variant="ghost"
            className="absolute top-1 right-1 size-7"
          >
            <span className="sr-only">Copy</span>
            <Copy className="size-3.5" />
          </HudButton>
        </div>
      </HudPopoverContent>
    </HudPopover>
  )
}
