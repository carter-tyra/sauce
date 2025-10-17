import { CalendarIcon } from "lucide-react"

import {
  HudAvatar,
  HudAvatarFallback,
  HudAvatarImage,
} from "@/registry/sauce/ui/hud-avatar"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudHoverCard,
  HudHoverCardContent,
  HudHoverCardTrigger,
} from "@/registry/sauce/ui/hud-hover-card"

export function HudHoverCardDemo() {
  return (
    <HudHoverCard>
      <HudHoverCardTrigger asChild>
        <HudButton variant="link" className="font-mono uppercase tracking-[-0.03em]">@nextjs</HudButton>
      </HudHoverCardTrigger>
      <HudHoverCardContent className="w-80">
        <div className="flex justify-between gap-4">
          <HudAvatar>
            <HudAvatarImage src="https://github.com/vercel.png" />
            <HudAvatarFallback className="text-xs uppercase font-mono">VC</HudAvatarFallback>
          </HudAvatar>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold font-mono tracking-[-0.03em]">@nextjs</h4>
            <p className="text-sm font-mono tracking-[-0.03em] text-foreground-secondary">
              The React Framework – created and maintained by @vercel.
            </p>
            <div className="text-[10px] font-mono tracking-[-0.03em] text-foreground uppercase py-1">
              Joined December 2021
            </div>
          </div>
        </div>
      </HudHoverCardContent>
    </HudHoverCard>
  )
}
