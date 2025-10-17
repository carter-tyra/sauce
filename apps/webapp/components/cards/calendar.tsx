"use client"

import { addDays } from "date-fns"

import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import { HudCard, HudCardContent } from "@/registry/sauce/ui/hud-card"

const start = new Date(2025, 5, 5)

export function CardsCalendar() {
  return (
    <HudCard className="hidden max-w-[260px] p-0 sm:flex">
      <HudCardContent className="p-0">
        <HudCalendar
          numberOfMonths={1}
          mode="range"
          defaultMonth={start}
          selected={{
            from: start,
            to: addDays(start, 8),
          }}
          className="text-[11px] font-mono uppercase tracking-[-0.03em]"
        />
      </HudCardContent>
    </HudCard>
  )
}
