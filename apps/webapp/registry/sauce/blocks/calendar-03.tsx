"use client"

import * as React from "react"

import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"

export default function Calendar03() {
  const [dates, setDates] = React.useState<Date[]>([
    new Date(2025, 5, 12),
    new Date(2025, 6, 24),
  ])

  return (
    <HudCalendar
      mode="multiple"
      numberOfMonths={2}
      defaultMonth={dates[0]}
      required
      selected={dates}
      onSelect={setDates}
      max={5}
      className="text-foreground-secondary rounded-none border font-mono text-xs tracking-[-0.03em] shadow-sm"
    />
  )
}
