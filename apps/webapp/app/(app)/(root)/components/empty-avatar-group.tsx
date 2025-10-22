import { PlusIcon } from "lucide-react"

import {
  HudAvatar,
  HudAvatarFallback,
  HudAvatarImage,
} from "@/registry/sauce/ui/hud-avatar"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudEmpty,
  HudEmptyContent,
  HudEmptyDescription,
  HudEmptyHeader,
  HudEmptyMedia,
  HudEmptyTitle,
} from "@/registry/sauce/ui/hud-empty"

export function EmptyAvatarGroup() {
  return (
    <HudEmpty className="flex-none border">
      <HudEmptyHeader>
        <HudEmptyMedia>
          <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:size-12 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
            <HudAvatar className="border border-border">
              <HudAvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <HudAvatarFallback className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">CN</HudAvatarFallback>
            </HudAvatar>
            <HudAvatar className="border border-border">
              <HudAvatarImage
                src="https://github.com/maxleiter.png"
                alt="@maxleiter"
              />
              <HudAvatarFallback className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">LR</HudAvatarFallback>
            </HudAvatar>
            <HudAvatar className="border border-border">
              <HudAvatarImage
                src="https://github.com/evilrabbit.png"
                alt="@evilrabbit"
                className="rounded-none"
              />
              <HudAvatarFallback className="text-foreground-secondary font-mono tracking-[-0.03em] text-sm">ER</HudAvatarFallback>
            </HudAvatar>
          </div>
        </HudEmptyMedia>
        <HudEmptyTitle className="text-primary/90 font-mono tracking-[-0.03em] text-sm">No Team Members</HudEmptyTitle>
        <HudEmptyDescription className="text-foreground-secondary font-mono text-xs">
          Invite your team to collaborate on this project.
        </HudEmptyDescription>
      </HudEmptyHeader>
      <HudEmptyContent>
        <HudButton size="sm" className="text-xs uppercase bg-black/95 border border-border text-foreground-secondary font-mono tracking-[-0.03em]">
          <PlusIcon className="size-2 text-foreground-secondary font-mono text-xs" />
          Invite Members
        </HudButton>
      </HudEmptyContent>
    </HudEmpty>
  );
}