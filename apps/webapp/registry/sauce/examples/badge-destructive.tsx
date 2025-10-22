import { HudBadge } from "@/registry/sauce/ui/hud-badge"

export default function BadgeDestructive() {
  return (
    <HudBadge
      variant="destructive"
      className="font-mono text-xs tracking-[-0.03em]"
    >
      Destructive
    </HudBadge>
  )
}
