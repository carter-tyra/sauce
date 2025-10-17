import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"

export function LabelDemo() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <div className="flex items-center gap-3">
        <HudCheckbox id="label-demo-terms" />
        <HudLabel htmlFor="label-demo-terms">Accept terms and conditions</HudLabel>
      </div>
      <div className="grid gap-3">
        <HudLabel htmlFor="label-demo-username">Username</HudLabel>
        <HudInput id="label-demo-username" placeholder="Username" />
      </div>
      <div className="group grid gap-3" data-disabled={true}>
        <HudLabel htmlFor="label-demo-disabled">Disabled</HudLabel>
        <HudInput id="label-demo-disabled" placeholder="Disabled" disabled />
      </div>
      <div className="grid gap-3">
        <HudLabel htmlFor="label-demo-message">Message</HudLabel>
        <HudTextarea id="label-demo-message" placeholder="Message" />
      </div>
    </div>
  )
}
