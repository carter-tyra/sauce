import { SearchIcon } from "lucide-react"

import {
  HudEmpty,
  HudEmptyContent,
  HudEmptyDescription,
  HudEmptyHeader,
  HudEmptyTitle,
} from "@/registry/sauce/ui/hud-empty"
import {
  HudInputGroup,
  HudInputGroupAddon,
  HudInputGroupInput,
} from "@/registry/sauce/ui/hud-input-group"
import { HudKbd } from "@/registry/sauce/ui/hud-kbd"

export function EmptyInputGroup() {
  return (
    <HudEmpty>
      <HudEmptyHeader>
        <HudEmptyTitle className="text-primary/90 font-mono tracking-[-0.03em] text-xs">404 - Not Found</HudEmptyTitle>
        <HudEmptyDescription className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
          The page you&apos;re looking for doesn&apos;t exist. Try searching for
          what you need below.
        </HudEmptyDescription>
      </HudEmptyHeader>
      <HudEmptyContent>
        <HudInputGroup className="w-3/4">
          <HudInputGroupInput placeholder="Try searching for pages..." className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border" />
          <HudInputGroupAddon>
            <SearchIcon className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
          </HudInputGroupAddon>
          <HudInputGroupAddon align="inline-end">
            <HudKbd className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">/</HudKbd>
          </HudInputGroupAddon>
        </HudInputGroup>
        <HudEmptyDescription className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
          Need help? <a href="#" className="text-primary font-mono tracking-[-0.03em] text-xs">Contact support</a>
        </HudEmptyDescription>
      </HudEmptyContent>
    </HudEmpty>
  )
}