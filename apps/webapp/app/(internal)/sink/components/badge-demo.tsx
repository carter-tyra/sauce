import { AlertCircleIcon, ArrowRightIcon, CheckIcon } from "lucide-react"

import { HudBadge } from "@/registry/sauce/ui/hud-badge"

export function BadgeDemo() {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex w-full flex-wrap gap-2">
        <HudBadge>HudBadge</HudBadge>
        <HudBadge variant="secondary">Secondary</HudBadge>
        <HudBadge variant="destructive">Destructive</HudBadge>
        <HudBadge variant="outline">Outline</HudBadge>
        <HudBadge variant="outline">
          <CheckIcon />
          HudBadge
        </HudBadge>
        <HudBadge variant="destructive">
          <AlertCircleIcon />
          Alert
        </HudBadge>
        <HudBadge className="h-5 min-w-5  px-1 font-mono tabular-nums">
          8
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5  px-1 font-mono tabular-nums"
          variant="destructive"
        >
          99
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5  px-1 font-mono tabular-nums"
          variant="outline"
        >
          20+
        </HudBadge>
      </div>
      <div className="flex w-full flex-wrap gap-2">
        <HudBadge asChild>
          <a href="#">
            Link <ArrowRightIcon />
          </a>
        </HudBadge>
        <HudBadge asChild variant="secondary">
          <a href="#">
            Link <ArrowRightIcon />
          </a>
        </HudBadge>
        <HudBadge asChild variant="destructive">
          <a href="#">
            Link <ArrowRightIcon />
          </a>
        </HudBadge>
        <HudBadge asChild variant="outline">
          <a href="#">
            Link <ArrowRightIcon />
          </a>
        </HudBadge>
      </div>
    </div>
  )
}
