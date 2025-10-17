"use client"

import * as React from "react"
import {
  IconCamera,
  IconChartBar,
  IconDashboard,
  IconDatabase,
  IconFileAi,
  IconFileDescription,
  IconFileWord,
  IconFolder,
  IconHelp,
  IconInnerShadowTop,
  IconListDetails,
  IconReport,
  IconSearch,
  IconSettings,
  IconUsers,
} from "@tabler/icons-react"

import { NavDocuments } from "@/registry/sauce/blocks/dashboard-01/components/nav-documents"
import { NavMain } from "@/registry/sauce/blocks/dashboard-01/components/nav-main"
import { NavSecondary } from "@/registry/sauce/blocks/dashboard-01/components/nav-secondary"
import { NavUser } from "@/registry/sauce/blocks/dashboard-01/components/nav-user"
import {
  HudSidebar,
  HudSidebarHeader,
  HudSidebarMenu,
  HudSidebarMenuItem,
  HudSidebarMenuButton,
  HudSidebarContent,
  HudSidebarFooter,
} from "@/registry/sauce/ui/hud-sidebar-two"

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "#",
      icon: IconDashboard,
    },
    {
      title: "Lifecycle",
      url: "#",
      icon: IconListDetails,
    },
    {
      title: "Analytics",
      url: "#",
      icon: IconChartBar,
    },
    {
      title: "Projects",
      url: "#",
      icon: IconFolder,
    },
    {
      title: "Team",
      url: "#",
      icon: IconUsers,
    },
  ],
  navClouds: [
    {
      title: "Capture",
      icon: IconCamera,
      isActive: true,
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
    {
      title: "Proposal",
      icon: IconFileDescription,
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
    {
      title: "Prompts",
      icon: IconFileAi,
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: "Settings",
      url: "#",
      icon: IconSettings,
    },
    {
      title: "Get Help",
      url: "#",
      icon: IconHelp,
    },
    {
      title: "Search",
      url: "#",
      icon: IconSearch,
    },
  ],
  documents: [
    {
      name: "Data Library",
      url: "#",
      icon: IconDatabase,
    },
    {
      name: "Reports",
      url: "#",
      icon: IconReport,
    },
    {
      name: "Word Assistant",
      url: "#",
      icon: IconFileWord,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof HudSidebar>) {
  return (
    <HudSidebar collapsible="offcanvas" {...props}>
      <HudSidebarHeader>
        <HudSidebarMenu>
          <HudSidebarMenuItem>
            <HudSidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a href="#">
                <IconInnerShadowTop className="!size-4" />
                <span className="text-[12px] font-brut-bold uppercase tracking-[-0.03em] text-primary/90">Acme Inc.</span>
              </a>
            </HudSidebarMenuButton>
          </HudSidebarMenuItem>
        </HudSidebarMenu>
      </HudSidebarHeader>
      <HudSidebarContent>
        <NavMain items={data.navMain} />
        <NavDocuments items={data.documents} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </HudSidebarContent>
      <HudSidebarFooter>
        <NavUser user={data.user} />
      </HudSidebarFooter>
    </HudSidebar>
  )
}
