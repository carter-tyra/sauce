import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import { HudLabel } from "@/registry/sauce/ui/hud-label"

export default function LabelDemo() {
  return (
    <div>
      <div className="flex items-center space-x-2">
        <HudCheckbox id="terms" />
        <HudLabel htmlFor="terms">Accept terms and conditions</HudLabel>
      </div>
    </div>
  )
}
