import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"

export default function InputFile() {
  return (
    <div className="grid w-full max-w-sm items-center gap-3">
      <HudLabel htmlFor="picture">Picture</HudLabel>
      <HudInput id="picture" type="file" />
    </div>
  )
}
