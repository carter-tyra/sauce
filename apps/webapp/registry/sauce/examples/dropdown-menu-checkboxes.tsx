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
        <HudButton
          variant="outline"
          className="text-foreground-secondary border-border bg-accent border font-mono text-xs uppercase"
        >
          Open
        </HudButton>
      </HudDropdownMenuTrigger>
      <HudDropdownMenuContent className="w-56">
        <HudDropdownMenuLabel className="text-primary/90 font-mono text-xs uppercase">
          Appearance
        </HudDropdownMenuLabel>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuCheckboxItem
          checked={showStatusBar}
          onCheckedChange={setShowStatusBar}
          className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase"
        >
          Status Bar
        </HudDropdownMenuCheckboxItem>
        <HudDropdownMenuCheckboxItem
          checked={showActivityBar}
          onCheckedChange={setShowActivityBar}
          disabled
          className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase"
        >
          Activity Bar
        </HudDropdownMenuCheckboxItem>
        <HudDropdownMenuCheckboxItem
          checked={showPanel}
          onCheckedChange={setShowPanel}
          className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase"
        >
          Panel
        </HudDropdownMenuCheckboxItem>
      </HudDropdownMenuContent>
    </HudDropdownMenu>
  )
}
