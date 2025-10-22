"use client"

import * as React from "react"
import { formatDateRange } from "little-date"
import { PlusIcon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import {
  HudCard,
  HudCardContent,
  HudCardFooter,
} from "@/registry/sauce/ui/hud-card"

const events = [
  {
    title: "Team Sync Meeting",
    from: "2025-06-12T09:00:00",
    to: "2025-06-12T10:00:00",
  },
  {
    title: "Design Review",
    from: "2025-06-12T11:30:00",
    to: "2025-06-12T12:30:00",
  },
  {
    title: "Client Presentation",
    from: "2025-06-12T14:00:00",
    to: "2025-06-12T15:00:00",
  },
]

export default function Calendar31() {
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
          required
        />
      </HudCardContent>
      <HudCardFooter className="flex flex-col items-start gap-3 border-t px-4 !pt-4">
        <div className="flex w-full items-center justify-between px-1">
          <div className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            {date?.toLocaleDateString("en-US", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </div>
          <HudButton
            variant="ghost"
            size="icon"
            className="text-foreground-secondary size-6 font-mono text-xs tracking-[-0.03em]"
            title="Add Event"
          >
            <PlusIcon className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]" />
            <span className="sr-only">Add Event</span>
          </HudButton>
        </div>
        <div className="flex w-full flex-col gap-2">
          {events.map((event) => (
            <div
              key={event.title}
              className="bg-muted after:bg-primary/70 text-foreground-secondary relative rounded-md p-2 pl-6 font-mono text-xs tracking-[-0.03em] uppercase after:absolute after:inset-y-2 after:left-2 after:w-1 after:rounded-full"
            >
              <div className="font-mono">{event.title}</div>
              <div className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase">
                {formatDateRange(new Date(event.from), new Date(event.to))}
              </div>
            </div>
          ))}
        </div>
      </HudCardFooter>
    </HudCard>
  )
}
