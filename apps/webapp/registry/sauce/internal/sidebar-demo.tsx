"use client"

import {
  CalendarIcon,
  HomeIcon,
  InboxIcon,
  SearchIcon,
  SettingsIcon,
} from "lucide-react"

import {
  HudSidebar,
  HudSidebarContent,
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarGroupLabel,
  HudSidebarInset,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  HudSidebarProvider,
  HudSidebarTrigger,
} from "@/registry/sauce/ui/hud-sidebar-two"

// Menu items.
const items = [
  {
    title: "Home",
    url: "#",
    icon: HomeIcon,
  },
  {
    title: "Inbox",
    url: "#",
    icon: InboxIcon,
  },
  {
    title: "Calendar",
    url: "#",
    icon: CalendarIcon,
  },
  {
    title: "Search",
    url: "#",
    icon: SearchIcon,
  },
  {
    title: "Settings",
    url: "#",
    icon: SettingsIcon,
  },
]

export default function AppSidebar() {
  return (
    <HudSidebarProvider>
      <HudSidebar>
        <HudSidebarContent>
          <HudSidebarGroup>
            <HudSidebarGroupLabel className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
              Application
            </HudSidebarGroupLabel>
            <HudSidebarGroupContent>
              <HudSidebarMenu>
                {items.map((item) => (
                  <HudSidebarMenuItem
                    key={item.title}
                    className="font-mono text-xs tracking-[-0.03em]"
                  >
                    <HudSidebarMenuButton asChild>
                      <a href={item.url}>
                        <item.icon className="text-foreground-secondary h-4 w-4" />
                        <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                          {item.title}
                        </span>
                      </a>
                    </HudSidebarMenuButton>
                  </HudSidebarMenuItem>
                ))}
              </HudSidebarMenu>
            </HudSidebarGroupContent>
          </HudSidebarGroup>
        </HudSidebarContent>
      </HudSidebar>
      <HudSidebarInset>
        <header className="flex h-12 items-center justify-between px-4">
          <HudSidebarTrigger className="text-foreground-secondary" />
        </header>
      </HudSidebarInset>
    </HudSidebarProvider>
  )
}
