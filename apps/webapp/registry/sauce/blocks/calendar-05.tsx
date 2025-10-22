"use client"

import * as React from "react"
import { type DateRange } from "react-day-picker"

import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"

export default function Calendar05() {
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>({
    from: new Date(2025, 5, 12),
    to: new Date(2025, 6, 15),
  })

  return (
    <HudCalendar
      mode="range"
      defaultMonth={dateRange?.from}
      selected={dateRange}
      onSelect={setDateRange}
      numberOfMonths={2}
      className="text-foreground-secondary rounded-none border font-mono text-xs tracking-[-0.03em] shadow-sm"
    />
  )
}
