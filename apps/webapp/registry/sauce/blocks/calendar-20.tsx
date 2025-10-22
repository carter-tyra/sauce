"use client"

import * as React from "react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import {
  HudCard,
  HudCardContent,
  HudCardFooter,
} from "@/registry/sauce/ui/hud-card"

export default function Calendar20() {
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2025, 5, 12)
  )
  const [selectedTime, setSelectedTime] = React.useState<string | null>("10:00")
  const timeSlots = Array.from({ length: 37 }, (_, i) => {
    const totalMinutes = i * 15
    const hour = Math.floor(totalMinutes / 60) + 9
    const minute = totalMinutes % 60
    return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`
  })

  const bookedDates = Array.from(
    { length: 3 },
    (_, i) => new Date(2025, 5, 17 + i)
  )

  return (
    <HudCard className="gap-0 p-0">
      <HudCardContent className="relative p-0 md:pr-48">
        <div className="p-6">
          <HudCalendar
            mode="single"
            selected={date}
            onSelect={setDate}
            defaultMonth={date}
            disabled={bookedDates}
            showOutsideDays={false}
            modifiers={{
              booked: bookedDates,
            }}
            modifiersClassNames={{
              booked:
                "[&>button]:line-through opacity-100 font-mono text-foreground-secondary tracking-[-0.03em] text-xs",
            }}
            className="text-foreground-secondary bg-transparent p-0 font-mono text-xs tracking-[-0.03em] [--cell-size:--spacing(10)] md:[--cell-size:--spacing(12)]"
            formatters={{
              formatWeekdayName: (date) => {
                return date.toLocaleString("en-US", { weekday: "short" })
              },
            }}
          />
        </div>
        <div className="no-scrollbar inset-y-0 right-0 flex max-h-72 w-full scroll-pb-6 flex-col gap-4 overflow-y-auto border-t p-6 md:absolute md:max-h-none md:w-48 md:border-t-0 md:border-l">
          <div className="grid gap-2">
            {timeSlots.map((time) => (
              <HudButton
                key={time}
                variant={selectedTime === time ? "default" : "outline"}
                onClick={() => setSelectedTime(time)}
                className="text-foreground-secondary w-full font-mono text-xs tracking-[-0.03em] shadow-none"
              >
                {time}
              </HudButton>
            ))}
          </div>
        </div>
      </HudCardContent>
      <HudCardFooter className="flex flex-col gap-4 border-t px-6 !py-5 md:flex-row">
        <div className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          {date && selectedTime ? (
            <>
              Your meeting is booked for{" "}
              <span className="text-foreground-secondary font-mono text-xs font-medium tracking-[-0.03em]">
                {" "}
                {date?.toLocaleDateString("en-US", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}{" "}
              </span>
              at{" "}
              <span className="text-foreground-secondary font-mono text-xs font-medium tracking-[-0.03em]">
                {selectedTime}
              </span>
              .
            </>
          ) : (
            <>Select a date and time for your meeting.</>
          )}
        </div>
        <HudButton
          disabled={!date || !selectedTime}
          className="text-foreground-secondary w-full font-mono text-xs tracking-[-0.03em] md:ml-auto md:w-auto"
          variant="outline"
        >
          Continue
        </HudButton>
      </HudCardFooter>
    </HudCard>
  )
}
