import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"

export default function InputWithLabel() {
  return (
    <div className="grid w-full max-w-sm items-center gap-3">
      <HudLabel htmlFor="email">Email</HudLabel>
      <HudInput type="email" id="email" placeholder="Email" />
    </div>
  )
}
