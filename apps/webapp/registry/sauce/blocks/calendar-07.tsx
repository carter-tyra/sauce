"use client"

import * as React from "react"
import { type DateRange } from "react-day-picker"

import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"

export default function Calendar07() {
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>({
    from: new Date(2025, 5, 18),
    to: new Date(2025, 6, 7),
  })

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <HudCalendar
        mode="range"
        defaultMonth={dateRange?.from}
        selected={dateRange}
        onSelect={setDateRange}
        numberOfMonths={2}
        min={2}
        max={20}
        className="text-foreground-secondary rounded-none border font-mono text-xs tracking-[-0.03em] shadow-sm"
      />
      <div className="text-foreground-secondary text-center font-mono text-xs tracking-[-0.03em]">
        Your stay must be between 2 and 20 nights
      </div>
    </div>
  )
}
