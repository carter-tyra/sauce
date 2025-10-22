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
        <HudCardTitle className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
          Appointment
        </HudCardTitle>
        <HudCardDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          Find a date
        </HudCardDescription>
        <HudCardAction>
          <HudButton
            size="sm"
            variant="hologram"
            className="text-foreground-secondary border-border border font-mono text-xs tracking-[-0.03em]"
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
          className="text-foreground-secondary bg-transparent p-0 font-mono text-xs tracking-[-0.03em]"
        />
      </HudCardContent>
    </HudCard>
  )
}
