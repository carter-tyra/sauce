"use client"

import {
  Folder,
  Forward,
  MoreHorizontal,
  Trash2,
  type LucideIcon,
} from "lucide-react"

import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuSeparator,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"
import {
  HudSidebarGroup,
  HudSidebarGroupLabel,
  HudSidebarMenu,
  HudSidebarMenuAction,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  useHudSidebar,
} from "@/registry/sauce/ui/hud-sidebar-two"

export function NavProjects({
  projects,
}: {
  projects: {
    name: string
    url: string
    icon: LucideIcon
  }[]
}) {
  const { isMobile } = useHudSidebar()

  return (
    <HudSidebarGroup className="group-data-[collapsible=icon]:hidden">
      <HudSidebarGroupLabel className="font-mono text-xs uppercase tracking-[-0.03em] text-foreground-secondary">Projects</HudSidebarGroupLabel>
      <HudSidebarMenu>
        {projects.map((item) => (
          <HudSidebarMenuItem key={item.name}>
            <HudSidebarMenuButton asChild>
              <a href={item.url}>
                <item.icon />
                <span className="font-mono text-xs uppercase tracking-[-0.03em] text-foreground">{item.name}</span>
              </a>
            </HudSidebarMenuButton>
            <HudDropdownMenu>
              <HudDropdownMenuTrigger asChild>
                <HudSidebarMenuAction showOnHover>
                  <MoreHorizontal />
                  <span className="sr-only font-mono text-xs uppercase tracking-[-0.03em] text-foreground-secondary">More</span>
                </HudSidebarMenuAction>
              </HudDropdownMenuTrigger>
              <HudDropdownMenuContent
                className="w-48 "
                side={isMobile ? "bottom" : "right"}
                align={isMobile ? "end" : "start"}
              >
                <HudDropdownMenuItem>
                  <Folder className="text-muted-foreground" />
                  <span className="font-mono text-xs uppercase tracking-[-0.03em] text-foreground-secondary">View Project</span>
                </HudDropdownMenuItem>
                <HudDropdownMenuItem>
                  <Forward className="text-muted-foreground" />
                  <span className="font-mono text-xs uppercase tracking-[-0.03em] text-foreground-secondary">Share Project</span>
                </HudDropdownMenuItem>
                <HudDropdownMenuSeparator />
                <HudDropdownMenuItem>
                  <Trash2 className="text-muted-foreground" />
                  <span className="font-mono text-xs uppercase tracking-[-0.03em] text-foreground-secondary">Delete Project</span>
                </HudDropdownMenuItem>
              </HudDropdownMenuContent>
            </HudDropdownMenu>
            </HudSidebarMenuItem>
        ))}
        <HudSidebarMenuItem>
          <HudSidebarMenuButton className="text-sidebar-foreground/70">
            <MoreHorizontal className="text-sidebar-foreground/70" />
            <span className="font-mono text-xs uppercase tracking-[-0.03em] text-foreground-secondary">More</span>
          </HudSidebarMenuButton>
        </HudSidebarMenuItem>
      </HudSidebarMenu>
    </HudSidebarGroup>
  )
}
