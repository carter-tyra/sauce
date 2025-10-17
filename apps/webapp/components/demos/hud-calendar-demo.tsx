"use client"

import * as React from "react"

import { HudCalendar } from "@/registry/sauce/ui/hud-cal"

export function HudCalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <HudCalendar
      mode="single"
      selected={date}
      onSelect={setDate}
      className="border shadow-sm"
      captionLayout="dropdown"
    />
  )
}
