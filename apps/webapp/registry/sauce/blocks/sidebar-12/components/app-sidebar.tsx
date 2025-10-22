import * as React from "react"
import { Plus } from "lucide-react"

import { Calendars } from "@/registry/sauce/blocks/sidebar-12/components/calendars"
import { DatePicker } from "@/registry/sauce/blocks/sidebar-12/components/date-picker"
import { NavUser } from "@/registry/sauce/blocks/sidebar-12/components/nav-user"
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

export function AppSidebar({
  ...props
}: React.ComponentProps<typeof HudSidebar>) {
  return (
    <HudSidebar {...props}>
      <HudSidebarHeader className="border-sidebar-border h-16 border-b">
        <NavUser user={data.user} />
      </HudSidebarHeader>
      <HudSidebarContent>
        <DatePicker />
        <HudSidebarSeparator className="text-foreground-secondary mx-0 text-xs" />
        <Calendars calendars={data.calendars} />
      </HudSidebarContent>
      <HudSidebarFooter>
        <HudSidebarMenu>
          <HudSidebarMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            <HudSidebarMenuButton className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
              <Plus className="text-foreground-secondary text-xs tracking-[-0.03em]" />
              <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                New Calendar
              </span>
            </HudSidebarMenuButton>
          </HudSidebarMenuItem>
        </HudSidebarMenu>
      </HudSidebarFooter>
      <HudSidebarRail />
    </HudSidebar>
  )
}
