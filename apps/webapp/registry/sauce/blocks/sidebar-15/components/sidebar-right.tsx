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
      <HudSidebarHeader className="border-sidebar-border h-16 border-b">
        <NavUser user={data.user} />
      </HudSidebarHeader>
      <HudSidebarContent>
        <DatePicker />
        <HudSidebarSeparator className="mx-0" />
        <Calendars calendars={data.calendars} />
      </HudSidebarContent>
      <HudSidebarFooter>
        <HudSidebarMenu>
          <HudSidebarMenuItem>
            <HudSidebarMenuButton>
              <Plus />
              <span>New Calendar</span>
            </HudSidebarMenuButton>
          </HudSidebarMenuItem>
        </HudSidebarMenu>
      </HudSidebarFooter>
    </HudSidebar>
  )
}
