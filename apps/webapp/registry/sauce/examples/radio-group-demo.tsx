import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudRadioGroup,
  HudRadioGroupItem,
} from "@/registry/sauce/ui/hud-radio-group"

export default function RadioGroupDemo() {
  return (
    <HudRadioGroup defaultValue="comfortable">
      <div className="flex items-center gap-3">
        <HudRadioGroupItem value="default" id="r1" />
        <HudLabel htmlFor="r1">Default</HudLabel>
      </div>
      <div className="flex items-center gap-3">
        <HudRadioGroupItem value="comfortable" id="r2" />
        <HudLabel htmlFor="r2">Comfortable</HudLabel>
      </div>
      <div className="flex items-center gap-3">
        <HudRadioGroupItem value="compact" id="r3" />
        <HudLabel htmlFor="r3">Compact</HudLabel>
      </div>
    </HudRadioGroup>
  )
}
