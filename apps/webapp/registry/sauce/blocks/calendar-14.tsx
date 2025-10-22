"use client"

import * as React from "react"

import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"

export default function Calendar14() {
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2025, 5, 12)
  )
  const bookedDates = Array.from(
    { length: 12 },
    (_, i) => new Date(2025, 5, 15 + i)
  )

  return (
    <HudCalendar
      mode="single"
      defaultMonth={date}
      selected={date}
      onSelect={setDate}
      disabled={bookedDates}
      modifiers={{
        booked: bookedDates,
      }}
      modifiersClassNames={{
        booked:
          "[&>button]:line-through opacity-100 font-mono text-foreground-secondary tracking-[-0.03em] text-xs",
      }}
      className="text-foreground-secondary rounded-none border font-mono text-xs tracking-[-0.03em] shadow-sm"
    />
  )
}
