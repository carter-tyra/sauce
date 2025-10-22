"use client"

import * as React from "react"
import { type DateRange } from "react-day-picker"

import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"

export default function Calendar11() {
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>({
    from: new Date(2025, 5, 17),
    to: new Date(2025, 5, 20),
  })

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <HudCalendar
        mode="range"
        selected={dateRange}
        onSelect={setDateRange}
        numberOfMonths={2}
        startMonth={new Date(2025, 5, 1)}
        endMonth={new Date(2025, 6, 31)}
        disableNavigation
        className="text-foreground-secondary rounded-none border font-mono text-xs tracking-[-0.03em] shadow-sm"
      />
      <div className="text-foreground-secondary text-center font-mono text-xs tracking-[-0.03em]">
        We are open in June and July only.
      </div>
    </div>
  )
}
