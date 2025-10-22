"use client"

import * as React from "react"
import { Clock2Icon } from "lucide-react"

import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import {
  HudCard,
  HudCardContent,
  HudCardFooter,
} from "@/registry/sauce/ui/hud-card"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"

export default function Calendar16() {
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
          className="text-foreground-secondary bg-transparent p-0 font-mono text-xs tracking-[-0.03em]"
        />
      </HudCardContent>
      <HudCardFooter className="flex flex-col gap-6 border-t px-4 !pt-4">
        <div className="flex w-full flex-col gap-3">
          <HudLabel
            htmlFor="time-from"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Start Time
          </HudLabel>
          <div className="relative flex w-full items-center gap-2">
            <Clock2Icon className="text-muted-foreground pointer-events-none absolute left-2.5 size-4 select-none" />
            <HudInput
              id="time-from"
              type="time"
              step="1"
              defaultValue="10:30:00"
              className="appearance-none pl-8 [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
            />
          </div>
        </div>
        <div className="flex w-full flex-col gap-3">
          <HudLabel
            htmlFor="time-to"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            End Time
          </HudLabel>
          <div className="relative flex w-full items-center gap-2">
            <Clock2Icon className="text-foreground-secondary pointer-events-none absolute left-2.5 size-4 font-mono text-xs tracking-[-0.03em] select-none" />
            <HudInput
              id="time-to"
              type="time"
              step="1"
              defaultValue="12:30:00"
              className="text-foreground-secondary appearance-none pl-8 font-mono text-xs tracking-[-0.03em] [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
            />
          </div>
        </div>
      </HudCardFooter>
    </HudCard>
  )
}
