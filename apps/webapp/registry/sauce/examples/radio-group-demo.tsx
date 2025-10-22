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
        <HudLabel
          htmlFor="r1"
          className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
        >
          Default
        </HudLabel>
      </div>
      <div className="flex items-center gap-3">
        <HudRadioGroupItem value="comfortable" id="r2" />
        <HudLabel
          htmlFor="r2"
          className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
        >
          Comfortable
        </HudLabel>
      </div>
      <div className="flex items-center gap-3">
        <HudRadioGroupItem value="compact" id="r3" />
        <HudLabel
          htmlFor="r3"
          className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
        >
          Compact
        </HudLabel>
      </div>
    </HudRadioGroup>
  )
}
