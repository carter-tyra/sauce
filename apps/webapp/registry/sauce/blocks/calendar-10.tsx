"use client"

import * as React from "react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import {
  HudCard,
  HudCardAction,
  HudCardContent,
  HudCardDescription,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"

export default function Calendar10() {
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2025, 5, 12)
  )
  const [month, setMonth] = React.useState<Date | undefined>(new Date())

  return (
    <HudCard>
      <HudCardHeader>
        <HudCardTitle>Appointment</HudCardTitle>
        <HudCardDescription>Find a date</HudCardDescription>
        <HudCardAction>
          <HudButton
            size="sm"
            variant="outline"
            onClick={() => {
              setMonth(new Date())
              setDate(new Date())
            }}
          >
            Today
          </HudButton>
        </HudCardAction>
      </HudCardHeader>
      <HudCardContent>
        <HudCalendar
          mode="single"
          month={month}
          onMonthChange={setMonth}
          selected={date}
          onSelect={setDate}
          className="bg-transparent p-0"
        />
      </HudCardContent>
    </HudCard>
  )
}
