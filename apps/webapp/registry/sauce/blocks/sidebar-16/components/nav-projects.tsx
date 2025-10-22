"use client"

import {
  Folder,
  MoreHorizontal,
  Share,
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
      <HudSidebarGroupLabel className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
        Projects
      </HudSidebarGroupLabel>
      <HudSidebarMenu>
        {projects.map((item) => (
          <HudSidebarMenuItem
            key={item.name}
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            <HudSidebarMenuButton asChild>
              <a
                href={item.url}
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                <item.icon className="text-foreground-secondary text-xs tracking-[-0.03em]" />
                <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  {item.name}
                </span>
              </a>
            </HudSidebarMenuButton>
            <HudDropdownMenu>
              <HudDropdownMenuTrigger asChild>
                <HudSidebarMenuAction showOnHover>
                  <MoreHorizontal className="text-foreground-secondary text-xs tracking-[-0.03em]" />
                  <span className="sr-only">More</span>
                </HudSidebarMenuAction>
              </HudDropdownMenuTrigger>
              <HudDropdownMenuContent
                className="text-foreground-secondary w-48 font-mono text-xs tracking-[-0.03em]"
                side={isMobile ? "bottom" : "right"}
                align={isMobile ? "end" : "start"}
              >
                <HudDropdownMenuItem>
                  <Folder className="text-foreground-secondary text-xs tracking-[-0.03em]" />
                  <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                    View Project
                  </span>
                </HudDropdownMenuItem>
                <HudDropdownMenuItem>
                  <Share className="text-foreground-secondary text-xs tracking-[-0.03em]" />
                  <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                    Share Project
                  </span>
                </HudDropdownMenuItem>
                <HudDropdownMenuSeparator className="text-foreground-secondary text-xs tracking-[-0.03em]" />
                <HudDropdownMenuItem>
                  <Trash2 className="text-foreground-secondary text-xs tracking-[-0.03em]" />
                  <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                    Delete Project
                  </span>
                </HudDropdownMenuItem>
              </HudDropdownMenuContent>
            </HudDropdownMenu>
          </HudSidebarMenuItem>
        ))}
        <HudSidebarMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          <HudSidebarMenuButton>
            <MoreHorizontal className="text-foreground-secondary text-xs tracking-[-0.03em]" />
            <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
              More
            </span>
          </HudSidebarMenuButton>
        </HudSidebarMenuItem>
      </HudSidebarMenu>
    </HudSidebarGroup>
  )
}
