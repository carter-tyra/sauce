"use client"

import * as React from "react"
import { addDays } from "date-fns"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import {
  HudCard,
  HudCardContent,
  HudCardFooter,
} from "@/registry/sauce/ui/hud-card"

export default function Calendar19() {
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2025, 5, 12)
  )

  return (
    <HudCard className="max-w-[300px] py-4">
      <HudCardContent className="px-4">
        <HudCalendar
          mode="single"
          selected={date}
          onSelect={setDate}
          defaultMonth={date}
          className="text-foreground-secondary bg-transparent p-0 font-mono text-xs tracking-[-0.03em] [--cell-size:--spacing(9.5)]"
        />
      </HudCardContent>
      <HudCardFooter className="flex flex-wrap gap-2 border-t px-4 !pt-4">
        {[
          { label: "Today", value: 0 },
          { label: "Tomorrow", value: 1 },
          { label: "In 3 days", value: 3 },
          { label: "In a week", value: 7 },
          { label: "In 2 weeks", value: 14 },
        ].map((preset) => (
          <HudButton
            key={preset.value}
            variant="outline"
            size="sm"
            className="text-foreground-secondary flex-1 font-mono text-xs tracking-[-0.03em]"
            onClick={() => {
              const newDate = addDays(new Date(), preset.value)
              setDate(newDate)
            }}
          >
            {preset.label}
          </HudButton>
        ))}
      </HudCardFooter>
    </HudCard>
  )
}
