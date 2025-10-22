"use client"

import * as React from "react"

import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"

export default function Calendar18() {
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2025, 5, 12)
  )

  return (
    <HudCalendar
      mode="single"
      selected={date}
      onSelect={setDate}
      className="text-foreground-secondary rounded-none border font-mono text-xs tracking-[-0.03em] [--cell-size:--spacing(11)] md:[--cell-size:--spacing(12)]"
      buttonVariant="ghost"
    />
  )
}
