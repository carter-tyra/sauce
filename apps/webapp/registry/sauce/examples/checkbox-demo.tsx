"use client"

import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import { HudLabel } from "@/registry/sauce/ui/hud-label"

export default function CheckboxDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <HudCheckbox id="terms" className="border-border rounded-none border" />
        <HudLabel
          htmlFor="terms"
          className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]"
        >
          Accept terms and conditions
        </HudLabel>
      </div>
      <div className="flex items-start gap-3">
        <HudCheckbox
          id="terms-2"
          defaultChecked
          className="border-border rounded-none border"
        />
        <div className="grid gap-2">
          <HudLabel
            htmlFor="terms-2"
            className="text-primary/90 font-mono text-sm tracking-[-0.03em]"
          >
            Accept terms and conditions
          </HudLabel>
          <p className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            By clicking this checkbox, you agree to the terms and conditions.
          </p>
        </div>
      </div>
      <div className="flex items-start gap-3">
        <HudCheckbox
          id="toggle"
          disabled
          className="border-border rounded-none border"
        />
        <HudLabel
          htmlFor="toggle"
          className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]"
        >
          Enable notifications
        </HudLabel>
      </div>
      <HudLabel className="hover:bg-accent/50 flex items-start gap-3 rounded-lg border p-3 has-[[aria-checked=true]]:border-blue-600 has-[[aria-checked=true]]:bg-blue-50 dark:has-[[aria-checked=true]]:border-blue-900 dark:has-[[aria-checked=true]]:bg-blue-950">
        <HudCheckbox
          id="toggle-2"
          defaultChecked
          className="rounded-none data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white dark:data-[state=checked]:border-blue-700 dark:data-[state=checked]:bg-blue-700"
        />
        <div className="grid gap-1.5 font-normal">
          <p className="eading-none font-mono text-sm tracking-[-0.03em]">
            Enable notifications
          </p>
          <p className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            You can enable or disable notifications at any time.
          </p>
        </div>
      </HudLabel>
    </div>
  )
}
