"use client"

import * as React from "react"
import { formatDateRange } from "little-date"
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

export default function Calendar30() {
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: new Date(2025, 5, 4),
    to: new Date(2025, 5, 10),
  })

  return (
    <div className="flex flex-col gap-3">
      <HudLabel htmlFor="dates" className="px-1">
        Select your stay
      </HudLabel>
      <HudPopover>
        <HudPopoverTrigger asChild>
          <HudButton
            variant="outline"
            id="dates"
            className="w-56 justify-between font-normal"
          >
            {range?.from && range?.to
              ? formatDateRange(range.from, range.to, {
                  includeTime: false,
                })
              : "Select date"}
            <ChevronDownIcon />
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
          />
        </HudPopoverContent>
      </HudPopover>
    </div>
  )
}
