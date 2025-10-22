import { AlertCircleIcon, BadgeCheckIcon, CheckIcon } from "lucide-react"

import { HudBadge } from "@/registry/sauce/ui/hud-badge"

export default function BadgeDemo() {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex w-full flex-wrap gap-2">
        <HudBadge className="font-mono text-xs tracking-[-0.03em]">
          Badge
        </HudBadge>
        <HudBadge
          variant="secondary"
          className="font-mono text-xs tracking-[-0.03em]"
        >
          Secondary
        </HudBadge>
        <HudBadge
          variant="destructive"
          className="font-mono text-xs tracking-[-0.03em]"
        >
          Destructive
        </HudBadge>
        <HudBadge
          variant="outline"
          className="font-mono text-xs tracking-[-0.03em]"
        >
          Outline
        </HudBadge>
      </div>
      <div className="flex w-full flex-wrap gap-2">
        <HudBadge
          variant="secondary"
          className="bg-blue-500 font-mono text-sm tracking-[-0.03em] text-white dark:bg-blue-600"
        >
          <BadgeCheckIcon />
          Verified
        </HudBadge>
        <HudBadge className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums">
          8
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums"
          variant="destructive"
        >
          99
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums"
          variant="outline"
        >
          20+
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums"
          variant="bracketed"
        >
          Bracketed
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums"
          variant="chamfered"
        >
          Chamfered
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums"
          variant="cornered"
        >
          Cornered
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums"
          variant="dot"
        >
          Dot
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums"
          variant="ghost"
        >
          Ghost
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums"
          variant="glitch"
        >
          Glitch
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums"
          variant="grid"
        >
          Grid
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums"
          variant="hologram"
        >
          Hologram
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums"
          variant="hud"
        >
          HUD
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums"
          variant="notched"
        >
          Notched
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums"
          variant="pulse"
        >
          Pulse
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums"
          variant="scanline"
        >
          Scanline
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums"
          variant="segmented"
        >
          Segmented
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums"
          variant="status"
        >
          Status
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums"
          variant="tactical"
        >
          Tactical
        </HudBadge>

        <HudBadge
          className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums"
          variant="terminal"
        >
          Terminal
        </HudBadge>
        <HudBadge
          className="h-5 min-w-5 px-1 font-mono text-sm tracking-[-0.03em] tabular-nums"
          variant="wireframe"
        >
          Wireframe
        </HudBadge>
      </div>
    </div>
  )
}
