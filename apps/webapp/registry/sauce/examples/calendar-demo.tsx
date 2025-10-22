"use client"

import * as React from "react"

import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"

export default function CalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <HudCalendar
      mode="single"
      selected={date}
      onSelect={setDate}
      className="rounded-none border font-mono text-xs tracking-[-0.03em] shadow-sm"
      captionLayout="dropdown"
    />
  )
}
