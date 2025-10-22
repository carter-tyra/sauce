"use client"

import { useState } from "react"

import {
  Field,
  FieldDescription,
  FieldTitle,
} from "@/registry/sauce/ui/hud-field"
import { HudSlider } from "@/registry/sauce/ui/hud-slider"

export function FieldSlider() {
  const [value, setValue] = useState([200, 800])
  return (
    <div className="w-full max-w-md">
      <Field>
        <FieldTitle className="text-primary/90 font-mono tracking-[-0.03em] text-xs">Price Range</FieldTitle>
        <FieldDescription className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
          Set your budget range ($
          <span className="font-medium tabular-nums text-foreground-secondary font-mono tracking-[-0.03em] text-xs">{value[0]}</span> -{" "}
          <span className="font-medium tabular-nums text-foreground-secondary font-mono tracking-[-0.03em] text-xs">{value[1]}</span>).
        </FieldDescription>
        <HudSlider
          value={value}
          onValueChange={setValue}
          max={1000}
          min={0}
          step={10}
          className="mt-2 w-full text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
          aria-label="Price Range"
        />
      </Field>
    </div>
  )
}