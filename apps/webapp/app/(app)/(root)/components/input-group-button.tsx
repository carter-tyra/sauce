"use client"

import * as React from "react"
import { IconInfoCircle, IconStar } from "@tabler/icons-react"

import {
  HudInputGroup,
  HudInputGroupAddon,
  HudInputGroupButton,
  HudInputGroupInput,
} from "@/registry/sauce/ui/hud-input-group"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

export function InputGroupButtonExample() {
  const [isFavorite, setIsFavorite] = React.useState(false)

  return (
    <div className="grid w-full max-w-sm gap-6">
      <HudLabel htmlFor="input-secure-19" className="sr-only text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
        Input Secure
      </HudLabel>
      <HudInputGroup className="border border-border">
        <HudInputGroupInput id="input-secure-19" className="!pl-0.5 text-foreground-secondary font-mono text-xs" />
        <HudPopover>
          <HudPopoverTrigger asChild>
            <HudInputGroupAddon>
              <HudInputGroupButton
                variant="cornered"
                size="icon-xs"
                aria-label="Info"
                className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
              >
                <IconInfoCircle className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
              </HudInputGroupButton>
            </HudInputGroupAddon>
          </HudPopoverTrigger>
          <HudPopoverContent
            align="start"
            alignOffset={10}
            className="flex flex-col gap-1 text-sm text-foreground-secondary font-mono tracking-[-0.03em]"
          >
            <p className="font-medium text-destructive font-mono tracking-[-0.03em] text-xs">Your connection is not secure.</p>
            <p className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">You should not enter any sensitive information on this site.</p>
          </HudPopoverContent>
        </HudPopover>
        <HudInputGroupAddon className="!pl-1 text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
          https://
        </HudInputGroupAddon>
        <HudInputGroupAddon align="inline-end">
          <HudInputGroupButton
            onClick={() => setIsFavorite(!isFavorite)}
            size="icon-xs"
            aria-label="Favorite"
          >
            <IconStar
              data-favorite={isFavorite}
              className="data-[favorite=true]:fill-primary data-[favorite=true]:stroke-primary text-foreground font-mono text-xs"
            />
          </HudInputGroupButton>
        </HudInputGroupAddon>
      </HudInputGroup>
    </div>
  )
}