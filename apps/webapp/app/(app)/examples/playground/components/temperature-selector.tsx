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

interface TemperatureSelectorProps {
  defaultValue: SliderProps["defaultValue"]
}

export function TemperatureSelector({
  defaultValue,
}: TemperatureSelectorProps) {
  const [value, setValue] = React.useState(defaultValue)

  return (
    <div className="grid gap-2 pt-2">
      <HudHoverCard openDelay={200}>
        <HudHoverCardTrigger asChild>
          <div className="grid gap-4">
            <div className="flex items-center justify-between">
              <HudLabel htmlFor="temperature">Temperature</HudLabel>
              <span className="text-muted-foreground hover:border-border w-12 border border-transparent px-2 py-0.5 text-right text-sm">
                {value}
              </span>
            </div>
            <HudSlider
              id="temperature"
              max={1}
              defaultValue={value}
              step={0.1}
              onValueChange={setValue}
              aria-label="Temperature"
            />
          </div>
        </HudHoverCardTrigger>
        <HudHoverCardContent
          align="start"
          className="w-[260px] text-sm"
          side="left"
        >
          Controls randomness: lowering results in less random completions. As
          the temperature approaches zero, the model will become deterministic
          and repetitive.
        </HudHoverCardContent>
      </HudHoverCard>
    </div>
  )
}
