"use client"

import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudButtonGroup } from "@/registry/sauce/ui/hud-button-group"

export function ButtonGroupNested() {
  return (
    <HudButtonGroup>
      <HudButtonGroup>
        <HudButton variant="outline" size="sm" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border">
          1
        </HudButton>
        <HudButton variant="outline" size="sm" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border">
          2
        </HudButton>
        <HudButton variant="outline" size="sm" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border">
          3
        </HudButton>
      </HudButtonGroup>
      <HudButtonGroup>
        <HudButton variant="outline" size="icon" aria-label="Previous" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs border border-border">
          <ArrowLeftIcon className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
        </HudButton>
        <HudButton variant="outline" size="icon" aria-label="Next" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs border border-border">
          <ArrowRightIcon className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
        </HudButton>
      </HudButtonGroup>
    </HudButtonGroup>
  )
}