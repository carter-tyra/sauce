"use client"

import * as React from "react"
import { SliderProps } from "@radix-ui/react-slider"

import {
  HudHoverCard,
  HudHoverCardContent,
  HudHoverCardTrigger,
} from "@/registry/sauce/ui/hud-hover-card"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import { HudSlider } from "@/registry/sauce/ui/hud-slider"

interface MaxLengthSelectorProps {
  defaultValue: SliderProps["defaultValue"]
}

export function MaxLengthSelector({ defaultValue }: MaxLengthSelectorProps) {
  const [value, setValue] = React.useState(defaultValue)

  return (
    <div className="grid gap-2 pt-2">
      <HudHoverCard openDelay={200}>
        <HudHoverCardTrigger asChild>
          <div className="grid gap-4">
            <div className="flex items-center justify-between">
              <HudLabel htmlFor="maxlength" className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">Maximum Length</HudLabel>
              <span className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase hover:border-border w-12 border border-transparent px-2 py-0.5 text-right text-sm">
                {value}
              </span>
            </div>
            <HudSlider
              id="maxlength"
              max={4000}
              defaultValue={value}
              step={10}
              onValueChange={setValue}
              aria-label="Maximum Length"
            />
          </div>
        </HudHoverCardTrigger>
        <HudHoverCardContent
          align="start"
          className="w-[260px] text-xs text-foreground-secondary font-mono tracking-[-0.03em]"
          side="left"
        >
          The maximum number of tokens to generate. Requests can use up to 2,048
          or 4,000 tokens, shared between prompt and completion. The exact limit
          varies by model.
        </HudHoverCardContent>
      </HudHoverCard>
    </div>
  )
}
