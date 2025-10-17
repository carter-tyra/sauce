import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudSpinner } from "@/registry/sauce/ui/hud-spinner"

export function SpinnerBadge() {
  return (
    <div className="flex items-center gap-2 [--radius:1.2rem]">
      <HudBadge>
        <HudSpinner />
        Syncing
      </HudBadge>
      <HudBadge variant="secondary">
        <HudSpinner />
        Updating
      </HudBadge>
      <HudBadge variant="outline">
        <HudSpinner />
        Loading
      </HudBadge>
    </div>
  )
}