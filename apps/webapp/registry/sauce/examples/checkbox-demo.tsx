"use client"

import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import { HudLabel } from "@/registry/sauce/ui/hud-label"

export default function CheckboxDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <HudCheckbox id="terms" />
        <HudLabel htmlFor="terms">Accept terms and conditions</HudLabel>
      </div>
      <div className="flex items-start gap-3">
        <HudCheckbox id="terms-2" defaultChecked />
        <div className="grid gap-2">
          <HudLabel htmlFor="terms-2">Accept terms and conditions</HudLabel>
          <p className="text-muted-foreground text-sm">
            By clicking this checkbox, you agree to the terms and conditions.
          </p>
        </div>
      </div>
      <div className="flex items-start gap-3">
        <HudCheckbox id="toggle" disabled />
        <HudLabel htmlFor="toggle">Enable notifications</HudLabel>
      </div>
      <HudLabel className="hover:bg-accent/50 flex items-start gap-3 rounded-lg border p-3 has-[[aria-checked=true]]:border-blue-600 has-[[aria-checked=true]]:bg-blue-50 dark:has-[[aria-checked=true]]:border-blue-900 dark:has-[[aria-checked=true]]:bg-blue-950">
        <HudCheckbox
          id="toggle-2"
          defaultChecked
          className="data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white dark:data-[state=checked]:border-blue-700 dark:data-[state=checked]:bg-blue-700"
        />
        <div className="grid gap-1.5 font-normal">
          <p className="text-sm leading-none font-medium">
            Enable notifications
          </p>
          <p className="text-muted-foreground text-sm">
            You can enable or disable notifications at any time.
          </p>
        </div>
      </HudLabel>
    </div>
  )
}
