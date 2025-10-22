"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import { type DateRange } from "react-day-picker"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

export default function Calendar23() {
  const [range, setRange] = React.useState<DateRange | undefined>(undefined)

  return (
    <div className="flex flex-col gap-3">
      <HudLabel
        htmlFor="dates"
        className="text-foreground-secondary px-1 font-mono text-xs tracking-[-0.03em]"
      >
        Select your stay
      </HudLabel>
      <HudPopover>
        <HudPopoverTrigger asChild>
          <HudButton
            variant="outline"
            id="dates"
            className="text-foreground-secondary w-56 justify-between font-mono text-xs font-normal tracking-[-0.03em]"
          >
            {range?.from && range?.to
              ? `${range.from.toLocaleDateString()} - ${range.to.toLocaleDateString()}`
              : "Select date"}
            <ChevronDownIcon className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]" />
          </HudButton>
        </HudPopoverTrigger>
        <HudPopoverContent className="w-auto overflow-hidden p-0" align="start">
          <HudCalendar
            mode="range"
            selected={range}
            captionLayout="dropdown"
            onSelect={(range) => {
              setRange(range)
            }}
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          />
        </HudPopoverContent>
      </HudPopover>
    </div>
  )
}
