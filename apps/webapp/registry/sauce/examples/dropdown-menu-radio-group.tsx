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
        <HudButton variant="outline">Open</HudButton>
      </HudDropdownMenuTrigger>
      <HudDropdownMenuContent className="w-56">
        <HudDropdownMenuLabel>Panel Position</HudDropdownMenuLabel>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <HudDropdownMenuRadioItem value="top">Top</HudDropdownMenuRadioItem>
          <HudDropdownMenuRadioItem value="bottom">Bottom</HudDropdownMenuRadioItem>
          <HudDropdownMenuRadioItem value="right">Right</HudDropdownMenuRadioItem>
        </HudDropdownMenuRadioGroup>
      </HudDropdownMenuContent>
    </HudDropdownMenu>
  )
}
