"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

export default function Calendar26() {
  const [openFrom, setOpenFrom] = React.useState(false)
  const [openTo, setOpenTo] = React.useState(false)
  const [dateFrom, setDateFrom] = React.useState<Date | undefined>(
    new Date("2025-06-01")
  )
  const [dateTo, setDateTo] = React.useState<Date | undefined>(
    new Date("2025-06-03")
  )

  return (
    <div className="flex w-full max-w-64 min-w-0 flex-col gap-6">
      <div className="flex gap-4">
        <div className="flex flex-1 flex-col gap-3">
          <HudLabel
            htmlFor="date-from"
            className="text-foreground-secondary px-1 font-mono text-xs tracking-[-0.03em]"
          >
            Check-in
          </HudLabel>
          <HudPopover open={openFrom} onOpenChange={setOpenFrom}>
            <HudPopoverTrigger asChild>
              <HudButton
                variant="outline"
                id="date-from"
                className="text-foreground-secondary w-full justify-between font-mono text-xs font-normal tracking-[-0.03em]"
              >
                {dateFrom
                  ? dateFrom.toLocaleDateString("en-US", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })
                  : "Select date"}
                <ChevronDownIcon className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]" />
              </HudButton>
            </HudPopoverTrigger>
            <HudPopoverContent
              className="w-auto overflow-hidden p-0"
              align="start"
            >
              <HudCalendar
                mode="single"
                selected={dateFrom}
                captionLayout="dropdown"
                onSelect={(date) => {
                  setDateFrom(date)
                  setOpenFrom(false)
                }}
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              />
            </HudPopoverContent>
          </HudPopover>
        </div>
        <div className="flex flex-col gap-3">
          <HudLabel
            htmlFor="time-from"
            className="text-foreground-secondary invisible px-1 font-mono text-xs tracking-[-0.03em]"
          >
            From
          </HudLabel>
          <HudInput
            type="time"
            id="time-from"
            step="1"
            defaultValue="10:30:00"
            className="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
          />
        </div>
      </div>
      <div className="flex gap-4">
        <div className="flex flex-1 flex-col gap-3">
          <HudLabel
            htmlFor="date-to"
            className="text-foreground-secondary px-1 font-mono text-xs tracking-[-0.03em]"
          >
            Check-out
          </HudLabel>
          <HudPopover open={openTo} onOpenChange={setOpenTo}>
            <HudPopoverTrigger asChild>
              <HudButton
                variant="outline"
                id="date-to"
                className="text-foreground-secondary w-full justify-between font-mono text-xs font-normal tracking-[-0.03em]"
              >
                {dateTo
                  ? dateTo.toLocaleDateString("en-US", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })
                  : "Select date"}
                <ChevronDownIcon className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]" />
              </HudButton>
            </HudPopoverTrigger>
            <HudPopoverContent
              className="w-auto overflow-hidden p-0"
              align="start"
            >
              <HudCalendar
                mode="single"
                selected={dateTo}
                captionLayout="dropdown"
                onSelect={(date) => {
                  setDateTo(date)
                  setOpenTo(false)
                }}
                disabled={dateFrom && { before: dateFrom }}
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              />
            </HudPopoverContent>
          </HudPopover>
        </div>
        <div className="flex flex-col gap-3">
          <HudLabel
            htmlFor="time-to"
            className="text-foreground-secondary invisible px-1 font-mono text-xs tracking-[-0.03em]"
          >
            To
          </HudLabel>
          <HudInput
            type="time"
            id="time-to"
            step="1"
            defaultValue="12:30:00"
            className="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
          />
        </div>
      </div>
    </div>
  )
}
