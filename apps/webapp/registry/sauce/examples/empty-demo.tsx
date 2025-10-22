import { Inbox } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudEmpty,
  HudEmptyContent,
  HudEmptyDescription,
  HudEmptyHeader,
  HudEmptyMedia,
  HudEmptyTitle,
} from "@/registry/sauce/ui/hud-empty"

export default function EmptyDemo() {
  return (
    <HudEmpty className="py-12">
      <HudEmptyHeader>
        <HudEmptyMedia variant="default">
          <Inbox className="h-10 w-10" />
        </HudEmptyMedia>
        <HudEmptyTitle className="font-mono text-lg tracking-[-0.03em]">
          No messages
        </HudEmptyTitle>
        <HudEmptyDescription className="font-mono text-sm tracking-[-0.03em]">
          You don&apos;t have any messages yet. Start a conversation to get
          started.
        </HudEmptyDescription>
      </HudEmptyHeader>
      <HudEmptyContent>
        <HudButton variant="outline" className="font-mono text-xs">
          New Message
        </HudButton>
      </HudEmptyContent>
    </HudEmpty>
  )
}
