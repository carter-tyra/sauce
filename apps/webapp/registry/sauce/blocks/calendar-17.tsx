"use client"

import * as React from "react"

import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import {
  HudCard,
  HudCardContent,
  HudCardFooter,
} from "@/registry/sauce/ui/hud-card"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"

export default function Calendar17() {
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2025, 5, 12)
  )

  return (
    <HudCard className="w-fit py-4">
      <HudCardContent className="px-4">
        <HudCalendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="text-foreground-secondary bg-transparent p-0 font-mono text-xs tracking-[-0.03em] [--cell-size:--spacing(10.5)]"
        />
      </HudCardContent>
      <HudCardFooter className="flex gap-2 border-t px-4 !pt-4 *:[div]:w-full">
        <div>
          <HudLabel htmlFor="time-from" className="sr-only">
            Start Time
          </HudLabel>
          <HudInput
            id="time-from"
            type="time"
            step="1"
            defaultValue="10:30:00"
            className="text-foreground-secondary appearance-none font-mono text-xs tracking-[-0.03em] [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
          />
        </div>
        <span>-</span>
        <div>
          <HudLabel htmlFor="time-to" className="sr-only">
            End Time
          </HudLabel>
          <HudInput
            id="time-to"
            type="time"
            step="1"
            defaultValue="12:30:00"
            className="text-foreground-secondary appearance-none font-mono text-xs tracking-[-0.03em] [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
          />
        </div>
      </HudCardFooter>
    </HudCard>
  )
}
