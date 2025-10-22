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
              ? formatDateRange(range.from, range.to, {
                  includeTime: false,
                })
              : "Select date"}
            <ChevronDownIcon className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]" />
          </HudButton>
        </HudPopoverTrigger>
        <HudPopoverContent
          className="text-foreground-secondary w-auto overflow-hidden p-0 font-mono text-xs tracking-[-0.03em]"
          align="start"
        >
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
