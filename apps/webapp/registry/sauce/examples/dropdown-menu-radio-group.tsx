"use client"

import * as React from "react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuLabel,
  HudDropdownMenuRadioGroup,
  HudDropdownMenuRadioItem,
  HudDropdownMenuSeparator,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"

export default function DropdownMenuRadioGroupDemo() {
  const [position, setPosition] = React.useState("bottom")

  return (
    <HudDropdownMenu>
      <HudDropdownMenuTrigger asChild>
        <HudButton
          variant="outline"
          className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase"
        >
          Open
        </HudButton>
      </HudDropdownMenuTrigger>
      <HudDropdownMenuContent className="w-56">
        <HudDropdownMenuLabel className="text-primary/80 font-mono text-xs uppercase">
          Panel Position
        </HudDropdownMenuLabel>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <HudDropdownMenuRadioItem
            value="top"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase"
          >
            Top
          </HudDropdownMenuRadioItem>
          <HudDropdownMenuRadioItem
            value="bottom"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase"
          >
            Bottom
          </HudDropdownMenuRadioItem>
          <HudDropdownMenuRadioItem
            value="right"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase"
          >
            Right
          </HudDropdownMenuRadioItem>
        </HudDropdownMenuRadioGroup>
      </HudDropdownMenuContent>
    </HudDropdownMenu>
  )
}
