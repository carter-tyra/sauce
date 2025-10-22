import { HudLabel } from "@/registry/sauce/ui/hud-label"
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"

export default function SwitchDemo() {
  return (
    <div className="flex items-center space-x-2">
      <HudSwitch id="airplane-mode" />
      <HudLabel
        htmlFor="airplane-mode"
        className="text-primary/70 text-xs tracking-[-0.03em]"
      >
        Airplane Mode
      </HudLabel>
    </div>
  )
}
