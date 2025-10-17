import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudInput } from "@/registry/sauce/ui/hud-input"

export default function InputWithButton() {
  return (
    <div className="flex w-full max-w-sm items-center gap-2">
      <HudInput type="email" placeholder="Email" />
      <HudButton type="submit" variant="outline">
        Subscribe
      </HudButton>
    </div>
  )
}
