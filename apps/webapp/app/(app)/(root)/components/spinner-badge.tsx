import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudSpinner } from "@/registry/sauce/ui/hud-spinner"

export function SpinnerBadge() {
  return (
    <div className="flex items-center gap-2 radius-md">
      <HudBadge className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border">
        <HudSpinner />
        Syncing
      </HudBadge>
      <HudBadge variant="secondary" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
        <HudSpinner />
        Updating
      </HudBadge>
      <HudBadge variant="outline" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
        <HudSpinner />
        Loading
      </HudBadge>
    </div>
  )
}