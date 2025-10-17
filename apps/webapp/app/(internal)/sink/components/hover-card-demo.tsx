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

export function HoverCardDemo() {
  return (
    <HudHoverCard>
      <HudHoverCardTrigger asChild>
        <HudButton variant="link">@nextjs</HudButton>
      </HudHoverCardTrigger>
      <HudHoverCardContent className="w-80" side="right">
        <div className="flex justify-between gap-4">
          <HudAvatar>
            <HudAvatarImage src="https://github.com/vercel.png" />
            <HudAvatarFallback>VC</HudAvatarFallback>
          </HudAvatar>
          <div className="flex flex-col gap-1">
            <h4 className="text-sm font-semibold">@nextjs</h4>
            <p className="text-sm">
              The React Framework – created and maintained by @vercel.
            </p>
            <div className="mt-1 flex items-center gap-2">
              <CalendarIcon className="text-muted-foreground size-4" />{" "}
              <span className="text-muted-foreground text-xs">
                Joined December 2021
              </span>
            </div>
          </div>
        </div>
      </HudHoverCardContent>
    </HudHoverCard>
  )
}
