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
        <HudEmptyTitle>404 - Not Found</HudEmptyTitle>
        <HudEmptyDescription>
          The page you&apos;re looking for doesn&apos;t exist. Try searching for
          what you need below.
        </HudEmptyDescription>
      </HudEmptyHeader>
      <HudEmptyContent>
        <HudInputGroup className="w-3/4">
          <HudInputGroupInput placeholder="Try searching for pages..." />
          <HudInputGroupAddon>
            <SearchIcon />
          </HudInputGroupAddon>
          <HudInputGroupAddon align="inline-end">
            <HudKbd>/</HudKbd>
          </HudInputGroupAddon>
        </HudInputGroup>
        <HudEmptyDescription>
          Need help? <a href="#">Contact support</a>
        </HudEmptyDescription>
      </HudEmptyContent>
    </HudEmpty>
  )
}