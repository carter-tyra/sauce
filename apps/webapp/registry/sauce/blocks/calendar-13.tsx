"use client"

import * as React from "react"

import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudSelect,
  HudSelectContent,
  HudSelectItem,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"

export default function Calendar13() {
  const [dropdown, setDropdown] =
    React.useState<React.ComponentProps<typeof Calendar>["captionLayout"]>(
      "dropdown"
    )
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2025, 5, 12)
  )

  return (
    <div className="flex flex-col gap-4">
      <HudCalendar
        mode="single"
        defaultMonth={date}
        selected={date}
        onSelect={setDate}
        captionLayout={dropdown}
        className="rounded-lg border shadow-sm"
      />
      <div className="flex flex-col gap-3">
        <HudLabel htmlFor="dropdown" className="px-1">
          Dropdown
        </HudLabel>
        <HudSelect
          value={dropdown}
          onValueChange={(value) =>
            setDropdown(
              value as React.ComponentProps<typeof Calendar>["captionLayout"]
            )
          }
        >
          <HudSelectTrigger
            id="dropdown"
            size="sm"
            className="bg-background w-full"
          >
            <HudSelectValue placeholder="Dropdown" />
          </HudSelectTrigger>
          <HudSelectContent align="center">
            <HudSelectItem value="dropdown">Month and Year</HudSelectItem>
            <HudSelectItem value="dropdown-months">Month Only</HudSelectItem>
            <HudSelectItem value="dropdown-years">Year Only</HudSelectItem>
          </HudSelectContent>
        </HudSelect>
      </div>
    </div>
  )
}
