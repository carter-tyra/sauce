"use client"

import * as React from "react"
import { type DateRange } from "react-day-picker"
import { enUS, es } from "react-day-picker/locale"

import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import {
  HudCard,
  HudCardAction,
  HudCardContent,
  HudCardDescription,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"
import {
  HudSelect,
  HudSelectContent,
  HudSelectItem,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"

const localizedStrings = {
  en: {
    title: "Book an appointment",
    description: "Select the dates for your appointment",
  },
  es: {
    title: "Reserva una cita",
    description: "Selecciona las fechas para tu cita",
  },
} as const

export default function Calendar12() {
  const [locale, setLocale] =
    React.useState<keyof typeof localizedStrings>("es")
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>({
    from: new Date(2025, 8, 9),
    to: new Date(2025, 8, 17),
  })

  return (
    <HudCard>
      <HudCardHeader className="border-b">
        <HudCardTitle className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
          {localizedStrings[locale].title}
        </HudCardTitle>
        <HudCardDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          {localizedStrings[locale].description}
        </HudCardDescription>
        <HudCardAction>
          <HudSelect
            value={locale}
            onValueChange={(value) =>
              setLocale(value as keyof typeof localizedStrings)
            }
          >
            <HudSelectTrigger className="text-foreground-secondary border-border w-[100px] border font-mono text-xs tracking-[-0.03em]">
              <HudSelectValue
                placeholder="Language"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              />
            </HudSelectTrigger>
            <HudSelectContent align="end">
              <HudSelectItem
                value="es"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                Español
              </HudSelectItem>
              <HudSelectItem
                value="en"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                English
              </HudSelectItem>
            </HudSelectContent>
          </HudSelect>
        </HudCardAction>
      </HudCardHeader>
      <HudCardContent>
        <HudCalendar
          mode="range"
          selected={dateRange}
          onSelect={setDateRange}
          defaultMonth={dateRange?.from}
          numberOfMonths={2}
          locale={locale === "es" ? es : enUS}
          className="bg-transparent p-0 font-mono text-xs tracking-[-0.03em]"
          buttonVariant="outline"
        />
      </HudCardContent>
    </HudCard>
  )
}
