"use client"

import {
  HudAvatar,
  HudAvatarFallback,
  HudAvatarImage,
} from "@/registry/sauce/ui/hud-avatar"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCard,
  HudCardContent,
  HudCardDescription,
  HudCardFooter,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudSelect,
  HudSelectContent,
  HudSelectItem,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"
import { HudSeparator } from "@/registry/sauce/ui/hud-separator"

const people = [
  {
    name: "Olivia Martin",
    email: "m@example.com",
    avatar: "/avatars/03.png",
  },
  {
    name: "Isabella Nguyen",
    email: "b@example.com",
    avatar: "/avatars/04.png",
  },
  {
    name: "Sofia Davis",
    email: "p@example.com",
    avatar: "/avatars/05.png",
  },
  {
    name: "Ethan Thompson",
    email: "e@example.com",
    avatar: "/avatars/01.png",
  },
]
export function CardsShare() {
  return (
    <HudCard>
      <HudCardHeader>
        <HudCardTitle className="text-[12px] font-brut-bold uppercase -tracking-wide pb-1">Share this document</HudCardTitle>
        <HudCardDescription className="text-[11px] font-mono tracking-[-0.03em]">
          Anyone with the link can view this document.
        </HudCardDescription>
      </HudCardHeader>
      <HudCardContent>
        <div className="flex items-center gap-2">
          <HudLabel htmlFor="link" className="sr-only text-[11px] font-mono uppercase tracking-[-0.03em]">
            Link
          </HudLabel>
          <HudInput
            id="link"
            value="http://example.com/link/to/document"
            className="h-8 text-[11px]"
            readOnly
          />
          <HudButton size="sm" variant="outline" className="shadow-none text-[11px] font-mono uppercase tracking-[-0.03em] text-foreground-secondary">
            Copy Link
          </HudButton>
        </div>
        <HudSeparator className="my-4" />
        <div className="flex flex-col gap-4">
          <div className="text-sm font-medium text-[12px] font-mono uppercase tracking-[-0.03em]">People with access</div>
          <div className="grid gap-6">
            {people.map((person) => (
              <div
                key={person.email}
                className="flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <HudAvatar className="rounded-none">
                    <HudAvatarImage src={person.avatar} alt="Image" />
                    <HudAvatarFallback>{person.name.charAt(0)}</HudAvatarFallback>
                  </HudAvatar>
                  <div>
                    <p className="text-sm leading-none font-medium text-[12px] font-mono uppercase tracking-[-0.03em]">
                      {person.name}
                    </p>
                    <p className="text-muted-foreground text-sm text-[11px] font-mono tracking-[-0.03em]">
                      {person.email}
                    </p>
                  </div>
                </div>
                <HudSelect defaultValue="edit">
                  <HudSelectTrigger
                    className="ml-auto pr-2 font-mono text-xs tracking-[-0.03em] text-foreground-secondary"
                    aria-label="Edit"
                    size="sm"
                  >
                    <HudSelectValue placeholder="Select" className="text-[11px] font-mono uppercase tracking-[-0.03em]" />
                  </HudSelectTrigger>
                  <HudSelectContent align="end">
                    <HudSelectItem value="edit" className="text-[11px] font-mono uppercase tracking-[-0.03em]">Can edit</HudSelectItem>
                    <HudSelectItem value="view" className="text-[11px] font-mono uppercase tracking-[-0.03em]">Can view</HudSelectItem>
                  </HudSelectContent>
                </HudSelect>
              </div>
            ))}
          </div>
        </div>
      </HudCardContent>
    </HudCard>
  )
}
