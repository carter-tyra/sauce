"use client"

import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"

export default function CheckboxWithText() {
  return (
    <div className="items-top flex gap-2">
      <HudCheckbox id="terms1" className="rounded-none" />
      <div className="grid gap-1.5 leading-none">
        <label
          htmlFor="terms1"
          className="text-foreground-secondary font-mono text-sm leading-none font-medium tracking-[-0.03em] peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          Accept terms and conditions
        </label>
        <p className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          You agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  )
}
