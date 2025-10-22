"use client"

import * as React from "react"
import { type DateRange } from "react-day-picker"

import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"

export default function Calendar04() {
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>({
    from: new Date(2025, 5, 9),
    to: new Date(2025, 5, 26),
  })

  return (
    <HudCalendar
      mode="range"
      defaultMonth={dateRange?.from}
      selected={dateRange}
      onSelect={setDateRange}
      className="text-foreground-secondary rounded-none border font-mono text-xs tracking-[-0.03em] shadow-sm"
    />
  )
}
