"use client"

import * as React from "react"
import { DropdownMenuCheckboxItemProps } from "@radix-ui/react-dropdown-menu"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDropdownMenu,
  HudDropdownMenuCheckboxItem,
  HudDropdownMenuContent,
  HudDropdownMenuLabel,
  HudDropdownMenuSeparator,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"

type Checked = DropdownMenuCheckboxItemProps["checked"]

export default function DropdownMenuCheckboxes() {
  const [showStatusBar, setShowStatusBar] = React.useState<Checked>(true)
  const [showActivityBar, setShowActivityBar] = React.useState<Checked>(false)
  const [showPanel, setShowPanel] = React.useState<Checked>(false)

  return (
    <HudDropdownMenu>
      <HudDropdownMenuTrigger asChild>
        <HudButton variant="outline">Open</HudButton>
      </HudDropdownMenuTrigger>
      <HudDropdownMenuContent className="w-56">
        <HudDropdownMenuLabel>Appearance</HudDropdownMenuLabel>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuCheckboxItem
          checked={showStatusBar}
          onCheckedChange={setShowStatusBar}
        >
          Status Bar
        </HudDropdownMenuCheckboxItem>
        <HudDropdownMenuCheckboxItem
          checked={showActivityBar}
          onCheckedChange={setShowActivityBar}
          disabled
        >
          Activity Bar
        </HudDropdownMenuCheckboxItem>
        <HudDropdownMenuCheckboxItem
          checked={showPanel}
          onCheckedChange={setShowPanel}
        >
          Panel
        </HudDropdownMenuCheckboxItem>
      </HudDropdownMenuContent>
    </HudDropdownMenu>
  )
}
