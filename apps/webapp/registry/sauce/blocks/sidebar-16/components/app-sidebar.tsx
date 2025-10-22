"use client"

import * as React from "react"
import {
  BookOpen,
  Bot,
  Command,
  Frame,
  LifeBuoy,
  Map,
  PieChart,
  Send,
  Settings2,
  SquareTerminal,
} from "lucide-react"

import { NavMain } from "@/registry/sauce/blocks/sidebar-16/components/nav-main"
import { NavProjects } from "@/registry/sauce/blocks/sidebar-16/components/nav-projects"
import { NavSecondary } from "@/registry/sauce/blocks/sidebar-16/components/nav-secondary"
import { NavUser } from "@/registry/sauce/blocks/sidebar-16/components/nav-user"
import {
  HudSidebar,
  HudSidebarContent,
  HudSidebarFooter,
  HudSidebarHeader,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
} from "@/registry/sauce/ui/hud-sidebar-two"

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Playground",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "History",
          url: "#",
        },
        {
          title: "Starred",
          url: "#",
        },
        {
          title: "Settings",
          url: "#",
        },
      ],
    },
    {
      title: "Models",
      url: "#",
      icon: Bot,
      items: [
        {
          title: "Genesis",
          url: "#",
        },
        {
          title: "Explorer",
          url: "#",
        },
        {
          title: "Quantum",
          url: "#",
        },
      ],
    },
    {
      title: "Documentation",
      url: "#",
      icon: BookOpen,
      items: [
        {
          title: "Introduction",
          url: "#",
        },
        {
          title: "Get Started",
          url: "#",
        },
        {
          title: "Tutorials",
          url: "#",
        },
        {
          title: "Changelog",
          url: "#",
        },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "General",
          url: "#",
        },
        {
          title: "Team",
          url: "#",
        },
        {
          title: "Billing",
          url: "#",
        },
        {
          title: "Limits",
          url: "#",
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: "Support",
      url: "#",
      icon: LifeBuoy,
    },
    {
      title: "Feedback",
      url: "#",
      icon: Send,
    },
  ],
  projects: [
    {
      name: "Design",
      url: "#",
      icon: Frame,
    },
    {
      name: "Sales & Marketing",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Travel",
      url: "#",
      icon: Map,
    },
  ],
}

export function AppSidebar({
  ...props
}: React.ComponentProps<typeof HudSidebar>) {
  return (
    <HudSidebar
      className="top-(--header-height) h-[calc(100svh-var(--header-height))]!"
      {...props}
    >
      <HudSidebarHeader>
        <HudSidebarMenu>
          <HudSidebarMenuItem>
            <HudSidebarMenuButton size="lg" asChild>
              <a href="#">
                <div className="bg-sidebar-primary text-foreground-secondary flex aspect-square size-8 items-center justify-center font-mono text-xs tracking-[-0.03em]">
                  <Command className="text-foreground-secondary size-4 text-xs tracking-[-0.03em]" />
                </div>
                <div className="text-foreground-secondary grid flex-1 text-left font-mono text-xs tracking-[-0.03em]">
                  <span className="text-foreground-secondary truncate font-mono text-xs tracking-[-0.03em]">
                    Acme Inc
                  </span>
                  <span className="text-foreground-secondary truncate font-mono text-xs tracking-[-0.03em]">
                    Enterprise
                  </span>
                </div>
              </a>
            </HudSidebarMenuButton>
          </HudSidebarMenuItem>
        </HudSidebarMenu>
      </HudSidebarHeader>
      <HudSidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </HudSidebarContent>
      <HudSidebarFooter>
        <NavUser user={data.user} />
      </HudSidebarFooter>
    </HudSidebar>
  )
}
