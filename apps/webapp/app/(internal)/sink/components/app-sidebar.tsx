"use client"

import * as React from "react"
import Link from "next/link"
import {
  AudioWaveform,
  BookOpen,
  Bot,
  ChevronRightIcon,
  Command,
  GalleryVerticalEnd,
  Search,
  Settings2,
  SquareTerminal,
} from "lucide-react"

import { Index } from "@/registry/__index__"
import { NavUser } from "@/registry/sauce/blocks/sidebar-07/components/nav-user"
import { TeamSwitcher } from "@/registry/sauce/blocks/sidebar-07/components/team-switcher"
import {
  HudCollapsible,
  HudCollapsibleContent,
  HudCollapsibleTrigger,
} from "@/registry/sauce/ui/hud-collapsible"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudSidebar,
  HudSidebarContent,
  HudSidebarFooter,
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarGroupLabel,
  HudSidebarHeader,
  HudSidebarInput,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  HudSidebarMenuSub,
  HudSidebarMenuSubButton,
  HudSidebarMenuSubItem,
  HudSidebarRail,
} from "@/registry/sauce/ui/hud-sidebar-two"

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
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
  components: Object.values(Index)
    .filter((item) => item.type === "registry:ui")
    .concat([
      {
        name: "combobox",
      },
    ])
    .sort((a, b) => a.name.localeCompare(b.name)),
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof HudSidebar>) {
  return (
    <HudSidebar collapsible="icon" {...props}>
      <HudSidebarHeader>
        <TeamSwitcher teams={data.teams} />
        <HudSidebarGroup className="py-0 group-data-[collapsible=icon]:hidden">
          <HudSidebarGroupContent>
            <form className="relative">
              <HudLabel htmlFor="search" className="sr-only">
                Search
              </HudLabel>
              <HudSidebarInput
                id="search"
                placeholder="Search the docs..."
                className="pl-8"
              />
              <Search className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" />
            </form>
          </HudSidebarGroupContent>
        </HudSidebarGroup>
      </HudSidebarHeader>
      <HudSidebarContent>
        <HudSidebarGroup>
          <HudSidebarGroupLabel className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">Platform</HudSidebarGroupLabel>
          <HudSidebarMenu>
            {data.navMain.map((item) => (
              <HudCollapsible
                key={item.title}
                asChild
                defaultOpen={item.isActive}
                className="group/collapsible font-mono text-foreground-secondary tracking-[-0.03em] text-xs"
              >
                <HudSidebarMenuItem className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                  <HudCollapsibleTrigger asChild className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                    <HudSidebarMenuButton tooltip={item.title} className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                      {item.icon && <item.icon className="text-foreground-secondary tracking-[-0.03em] text-xs" />}
                      <span className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">{item.title}</span>
                      <ChevronRightIcon className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    </HudSidebarMenuButton>
                  </HudCollapsibleTrigger>
                  <HudCollapsibleContent className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                    <HudSidebarMenuSub className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                      {item.items?.map((subItem) => (
                        <HudSidebarMenuSubItem key={subItem.title} className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                          <HudSidebarMenuSubButton asChild className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                            <a href={subItem.url} className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                              <span className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">{subItem.title}</span>
                            </a>
                          </HudSidebarMenuSubButton>
                        </HudSidebarMenuSubItem>
                      ))}
                    </HudSidebarMenuSub>
                  </HudCollapsibleContent>
                </HudSidebarMenuItem>
              </HudCollapsible>
            ))}
          </HudSidebarMenu>
        </HudSidebarGroup>
        <HudSidebarGroup className="group-data-[collapsible=icon]:hidden">
          <HudSidebarGroupLabel className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">Components</HudSidebarGroupLabel>
          <HudSidebarMenu>
            {data.components.map((item) => (
              <HudSidebarMenuItem key={item.name} className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                <HudSidebarMenuButton asChild className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                  <Link href={`/sink#${item.name}`}>
                    <span className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">{getComponentName(item.name)}</span>
                  </Link>
                </HudSidebarMenuButton>
              </HudSidebarMenuItem>
            ))}
          </HudSidebarMenu>
        </HudSidebarGroup>
      </HudSidebarContent>
      <HudSidebarFooter>
        <NavUser user={data.user} />
      </HudSidebarFooter>
      <HudSidebarRail />
    </HudSidebar>
  )
}

function getComponentName(name: string) {
  // convert kebab-case to title case
  return name.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase())
}
