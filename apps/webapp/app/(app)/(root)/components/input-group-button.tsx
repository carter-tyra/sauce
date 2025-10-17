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
      <HudLabel htmlFor="input-secure-19" className="sr-only">
        Input Secure
      </HudLabel>
      <HudInputGroup className="[--radius:9999px]">
        <HudInputGroupInput id="input-secure-19" className="!pl-0.5" />
        <HudPopover>
          <HudPopoverTrigger asChild>
            <HudInputGroupAddon>
              <HudInputGroupButton
                variant="secondary"
                size="icon-xs"
                aria-label="Info"
              >
                <IconInfoCircle />
              </HudInputGroupButton>
            </HudInputGroupAddon>
          </HudPopoverTrigger>
          <HudPopoverContent
            align="start"
            alignOffset={10}
            className="flex flex-col gap-1 text-sm"
          >
            <p className="font-medium">Your connection is not secure.</p>
            <p>You should not enter any sensitive information on this site.</p>
          </HudPopoverContent>
        </HudPopover>
        <HudInputGroupAddon className="text-muted-foreground !pl-1">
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
              className="data-[favorite=true]:fill-primary data-[favorite=true]:stroke-primary"
            />
          </HudInputGroupButton>
        </HudInputGroupAddon>
      </HudInputGroup>
    </div>
  )
}