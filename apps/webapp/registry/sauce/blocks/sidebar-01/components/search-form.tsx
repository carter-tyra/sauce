import { Search } from "lucide-react"

import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarInput,
} from "@/registry/sauce/ui/hud-sidebar-two"

export function SearchForm({ ...props }: React.ComponentProps<"form">) {
  return (
    <form {...props}>
      <HudSidebarGroup className="py-0">
        <HudSidebarGroupContent className="relative">
          <HudLabel
            htmlFor="search"
            className="text-foreground-secondary sr-only font-mono text-xs tracking-[-0.03em]"
          >
            Search
          </HudLabel>
          <HudSidebarInput
            id="search"
            placeholder="Search the docs..."
            className="text-foreground-secondary placeholder:text-foreground-secondary pl-8 font-mono text-xs tracking-[-0.03em] placeholder:text-xs"
          />
          <Search className="text-foreground-secondary pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" />
        </HudSidebarGroupContent>
      </HudSidebarGroup>
    </form>
  )
}
