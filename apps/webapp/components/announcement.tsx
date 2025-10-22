import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { HudBadge } from "@/registry/sauce/ui/hud-badge"

export function Announcement() {
  return (
    <HudBadge asChild variant="secondary" className="border border-border rounded-none bg-black/95 dark:bg-foreground/10">
      <Link href="/docs/changelog" className="font-mono uppercase tracking-[-0.03em] text-[10px] text-foreground-secondary dark:text-foreground">
        <span className="flex size-2  bg-blue-500" title="New" />
        New Components: Field, Input Group, Item and more <ArrowRightIcon />
      </Link>
    </HudBadge>
  )
}