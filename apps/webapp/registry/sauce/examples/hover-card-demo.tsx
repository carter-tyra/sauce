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
        <HudButton
          variant="link"
          className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase"
        >
          @nextjs
        </HudButton>
      </HudHoverCardTrigger>
      <HudHoverCardContent className="w-80">
        <div className="flex justify-between gap-4">
          <HudAvatar>
            <HudAvatarImage src="https://github.com/vercel.png" />
            <HudAvatarFallback>VC</HudAvatarFallback>
          </HudAvatar>
          <div className="space-y-1">
            <h4 className="text-primary/90 font-mono text-xs font-semibold tracking-[-0.03em] uppercase">
              @nextjs
            </h4>
            <p className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
              The React Framework – created and maintained by @vercel.
            </p>
            <div className="text-foreground-secondary font-mono text-[11px] tracking-[-0.03em]">
              Joined December 2021
            </div>
          </div>
        </div>
      </HudHoverCardContent>
    </HudHoverCard>
  )
}
