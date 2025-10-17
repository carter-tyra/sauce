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
            <HudAvatar>
              <HudAvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <HudAvatarFallback>CN</HudAvatarFallback>
            </HudAvatar>
            <HudAvatar>
              <HudAvatarImage
                src="https://github.com/maxleiter.png"
                alt="@maxleiter"
              />
              <HudAvatarFallback>LR</HudAvatarFallback>
            </HudAvatar>
            <HudAvatar>
              <HudAvatarImage
                src="https://github.com/evilrabbit.png"
                alt="@evilrabbit"
                className="rounded-none"
              />
              <HudAvatarFallback>ER</HudAvatarFallback>
            </HudAvatar>
          </div>
        </HudEmptyMedia>
        <HudEmptyTitle>No Team Members</HudEmptyTitle>
        <HudEmptyDescription>
          Invite your team to collaborate on this project.
        </HudEmptyDescription>
      </HudEmptyHeader>
      <HudEmptyContent>
        <HudButton size="sm" className="text-[10px] font-mono uppercase tracking-[-0.03em]">
          <PlusIcon className="size-2" />
          Invite Members
        </HudButton>
      </HudEmptyContent>
    </HudEmpty>
  );
}