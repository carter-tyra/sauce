import { HudLabel } from "@/registry/sauce/ui/hud-label"
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"

export function SwitchDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-2">
        <HudSwitch id="switch-demo-airplane-mode" />
        <HudLabel htmlFor="switch-demo-airplane-mode">Airplane Mode</HudLabel>
      </div>
      <div className="flex items-center gap-2">
        <HudSwitch
          id="switch-demo-bluetooth"
          className="data-[state=checked]:bg-blue-500 dark:data-[state=checked]:bg-blue-600"
          defaultChecked
        />
        <HudLabel htmlFor="switch-demo-bluetooth">Bluetooth</HudLabel>
      </div>
      <HudLabel className="flex items-center gap-6  border p-4 has-[[data-state=checked]]:border-blue-600">
        <div className="flex flex-col gap-1">
          <div className="font-medium">Share across devices</div>
          <div className="text-muted-foreground text-sm font-normal">
            Focus is shared across devices, and turns off when you leave the
            app.
          </div>
        </div>
        <HudSwitch
          id="switch-demo-focus-mode"
          className="data-[state=checked]:bg-blue-500 dark:data-[state=checked]:bg-blue-600"
        />
      </HudLabel>
    </div>
  )
}
