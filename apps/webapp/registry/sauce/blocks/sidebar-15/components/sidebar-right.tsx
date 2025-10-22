import * as React from "react"
import { Plus } from "lucide-react"

import { Calendars } from "@/registry/sauce/blocks/sidebar-15/components/calendars"
import { DatePicker } from "@/registry/sauce/blocks/sidebar-15/components/date-picker"
import { NavUser } from "@/registry/sauce/blocks/sidebar-15/components/nav-user"
import {
  HudSidebar,
  HudSidebarContent,
  HudSidebarFooter,
  HudSidebarHeader,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  HudSidebarRail,
  HudSidebarSeparator,
} from "@/registry/sauce/ui/hud-sidebar-two"

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  calendars: [
    {
      name: "My Calendars",
      items: ["Personal", "Work", "Family"],
    },
    {
      name: "Favorites",
      items: ["Holidays", "Birthdays"],
    },
    {
      name: "Other",
      items: ["Travel", "Reminders", "Deadlines"],
    },
  ],
}

export function SidebarRight({
  ...props
}: React.ComponentProps<typeof HudSidebar>) {
  return (
    <HudSidebar
      collapsible="none"
      className="sticky top-0 hidden h-svh border-l lg:flex"
      {...props}
    >
      <HudSidebarHeader className="border-sidebar-border text-foreground-secondary h-16 border-b font-mono text-xs tracking-[-0.03em]">
        <NavUser user={data.user} />
      </HudSidebarHeader>
      <HudSidebarContent>
        <DatePicker />
        <HudSidebarSeparator className="text-foreground-secondary mx-0 text-xs tracking-[-0.03em]" />
        <Calendars calendars={data.calendars} />
      </HudSidebarContent>
      <HudSidebarFooter>
        <HudSidebarMenu>
          <HudSidebarMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            <HudSidebarMenuButton>
              <Plus className="text-foreground-secondary text-xs tracking-[-0.03em]" />
              <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                New Calendar
              </span>
            </HudSidebarMenuButton>
          </HudSidebarMenuItem>
        </HudSidebarMenu>
      </HudSidebarFooter>
    </HudSidebar>
  )
}
