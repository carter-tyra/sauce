"use client"

import * as React from "react"

import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"

export default function Calendar08() {
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2025, 5, 12)
  )

  return (
    <HudCalendar
      mode="single"
      defaultMonth={date}
      selected={date}
      onSelect={setDate}
      disabled={{
        before: new Date(2025, 5, 12),
      }}
      className="text-foreground-secondary rounded-none border font-mono text-xs tracking-[-0.03em] shadow-sm"
    />
  )
}
