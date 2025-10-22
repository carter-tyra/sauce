import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import {
  HudSidebarGroup,
  HudSidebarGroupContent,
} from "@/registry/sauce/ui/hud-sidebar-two"

export function DatePicker() {
  return (
    <HudSidebarGroup className="px-0">
      <HudSidebarGroupContent>
        <HudCalendar className="[&_[role=gridcell].bg-accent]:bg-sidebar-primary [&_[role=gridcell].bg-accent]:text-sidebar-primary-foreground text-foreground-secondary font-mono text-xs tracking-[-0.03em] [&_[role=gridcell]]:w-[33px]" />
      </HudSidebarGroupContent>
    </HudSidebarGroup>
  )
}
