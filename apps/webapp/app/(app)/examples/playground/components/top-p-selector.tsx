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

interface TopPSelectorProps {
  defaultValue: SliderProps["defaultValue"]
}

export function TopPSelector({ defaultValue }: TopPSelectorProps) {
  const [value, setValue] = React.useState(defaultValue)

  return (
    <div className="grid gap-2 pt-2">
      <HudHoverCard openDelay={200}>
        <HudHoverCardTrigger asChild>
          <div className="grid gap-4">
            <div className="flex items-center justify-between">
              <HudLabel htmlFor="top-p">Top P</HudLabel>
              <span className="text-muted-foreground hover:border-border w-12 border border-transparent px-2 py-0.5 text-right text-sm">
                {value}
              </span>
            </div>
            <HudSlider
              id="top-p"
              max={1}
              defaultValue={value}
              step={0.1}
              onValueChange={setValue}
              aria-label="Top P"
            />
          </div>
        </HudHoverCardTrigger>
        <HudHoverCardContent
          align="start"
          className="w-[260px] text-sm"
          side="left"
        >
          Control diversity via nucleus sampling: 0.5 means half of all
          likelihood-weighted options are considered.
        </HudHoverCardContent>
      </HudHoverCard>
    </div>
  )
}
