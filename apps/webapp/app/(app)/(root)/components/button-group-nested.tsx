"use client"

import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudButtonGroup } from "@/registry/sauce/ui/hud-button-group"

export function ButtonGroupNested() {
  return (
    <HudButtonGroup>
      <HudButtonGroup>
        <HudButton variant="outline" size="sm">
          1
        </HudButton>
        <HudButton variant="outline" size="sm">
          2
        </HudButton>
        <HudButton variant="outline" size="sm">
          3
        </HudButton>
      </HudButtonGroup>
      <HudButtonGroup>
        <HudButton variant="outline" size="icon-sm" aria-label="Previous">
          <ArrowLeftIcon />
        </HudButton>
        <HudButton variant="outline" size="icon-sm" aria-label="Next">
          <ArrowRightIcon />
        </HudButton>
      </HudButtonGroup>
    </HudButtonGroup>
  )
}