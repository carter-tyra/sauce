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

export default function HoverCardDemo() {
  return (
    <HudHoverCard>
      <HudHoverCardTrigger asChild>
        <HudButton variant="link">@nextjs</HudButton>
      </HudHoverCardTrigger>
      <HudHoverCardContent className="w-80">
        <div className="flex justify-between gap-4">
          <HudAvatar>
            <HudAvatarImage src="https://github.com/vercel.png" />
            <HudAvatarFallback>VC</HudAvatarFallback>
          </HudAvatar>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold">@nextjs</h4>
            <p className="text-sm">
              The React Framework – created and maintained by @vercel.
            </p>
            <div className="text-muted-foreground text-xs">
              Joined December 2021
            </div>
          </div>
        </div>
      </HudHoverCardContent>
    </HudHoverCard>
  )
}
