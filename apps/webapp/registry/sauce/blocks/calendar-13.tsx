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
    React.useState<React.ComponentProps<typeof HudCalendar>["captionLayout"]>(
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
        className="text-foreground-secondary rounded-none border font-mono text-xs tracking-[-0.03em] shadow-sm"
      />
      <div className="flex flex-col gap-3">
        <HudLabel
          htmlFor="dropdown"
          className="text-foreground-secondary px-1 font-mono text-xs tracking-[-0.03em]"
        >
          Dropdown
        </HudLabel>
        <HudSelect
          value={dropdown}
          onValueChange={(value) =>
            setDropdown(
              value as React.ComponentProps<typeof HudCalendar>["captionLayout"]
            )
          }
        >
          <HudSelectTrigger
            id="dropdown"
            size="sm"
            className="bg-background text-foreground-secondary w-full font-mono text-xs tracking-[-0.03em]"
          >
            <HudSelectValue
              placeholder="Dropdown"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            />
          </HudSelectTrigger>
          <HudSelectContent align="center">
            <HudSelectItem
              value="dropdown"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              Month and Year
            </HudSelectItem>
            <HudSelectItem
              value="dropdown-months"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              Month Only
            </HudSelectItem>
            <HudSelectItem
              value="dropdown-years"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              Year Only
            </HudSelectItem>
          </HudSelectContent>
        </HudSelect>
      </div>
    </div>
  )
}
