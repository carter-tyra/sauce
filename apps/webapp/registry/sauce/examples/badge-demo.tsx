import { AlertCircleIcon, BadgeCheckIcon, CheckIcon } from "lucide-react"

import { HudBadge } from "@/registry/sauce/ui/hud-badge"

export default function BadgeDemo() {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex w-full flex-wrap gap-2">
        <HudBadge>Badge</HudBadge>
        <HudBadge variant="secondary">Secondary</HudBadge>
        <HudBadge variant="destructive">Destructive</HudBadge>
        <HudBadge variant="outline">Outline</HudBadge>
      </div>
      <div className="flex w-full flex-wrap gap-2">
        <HudBadge
          variant="secondary"
          className="bg-blue-500 text-white dark:bg-blue-600"
        >
          <BadgeCheckIcon />
          Verified
        </HudBadge>
        <HudBadge className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums">
          8
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums"
          variant="destructive"
        >
          99
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums"
          variant="outline"
        >
          20+
        </HudBadge>
      </div>
    </div>
  )
}
