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
        <HudCardTitle>{localizedStrings[locale].title}</HudCardTitle>
        <HudCardDescription>
          {localizedStrings[locale].description}
        </HudCardDescription>
        <HudCardAction>
          <HudSelect
            value={locale}
            onValueChange={(value) =>
              setLocale(value as keyof typeof localizedStrings)
            }
          >
            <HudSelectTrigger className="w-[100px]">
              <HudSelectValue placeholder="Language" />
            </HudSelectTrigger>
            <HudSelectContent align="end">
              <HudSelectItem value="es">Español</HudSelectItem>
              <HudSelectItem value="en">English</HudSelectItem>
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
          className="bg-transparent p-0"
          buttonVariant="outline"
        />
      </HudCardContent>
    </HudCard>
  )
}
