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
      <HudSidebarGroupLabel className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase">
        Projects
      </HudSidebarGroupLabel>
      <HudSidebarMenu>
        {projects.map((item) => (
          <HudSidebarMenuItem
            key={item.name}
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            <HudSidebarMenuButton
              asChild
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              <a
                href={item.url}
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                <item.icon className="text-foreground-secondary text-xs" />
                <span className="text-primary/90 font-mono text-xs tracking-[-0.03em]">
                  {item.name}
                </span>
              </a>
            </HudSidebarMenuButton>
            <HudDropdownMenu>
              <HudDropdownMenuTrigger
                asChild
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                <HudSidebarMenuAction showOnHover>
                  <MoreHorizontal className="text-foreground-secondary size-4" />
                  <span className="sr-only">More</span>
                </HudSidebarMenuAction>
              </HudDropdownMenuTrigger>
              <HudDropdownMenuContent
                className="text-foreground-secondary w-48 font-mono text-xs tracking-[-0.03em]"
                side={isMobile ? "bottom" : "right"}
                align={isMobile ? "end" : "start"}
              >
                <HudDropdownMenuItem>
                  <Folder className="text-foreground-secondary size-4" />
                  <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                    View Project
                  </span>
                </HudDropdownMenuItem>
                <HudDropdownMenuItem>
                  <Forward className="text-foreground-secondary size-4" />
                  <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                    Share Project
                  </span>
                </HudDropdownMenuItem>
                <HudDropdownMenuSeparator />
                <HudDropdownMenuItem>
                  <Trash2 className="text-foreground-secondary size-4" />
                  <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                    Delete Project
                  </span>
                </HudDropdownMenuItem>
              </HudDropdownMenuContent>
            </HudDropdownMenu>
          </HudSidebarMenuItem>
        ))}
        <HudSidebarMenuItem>
          <HudSidebarMenuButton className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            <MoreHorizontal className="text-foreground-secondary size-4" />
            <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
              More
            </span>
          </HudSidebarMenuButton>
        </HudSidebarMenuItem>
      </HudSidebarMenu>
    </HudSidebarGroup>
  )
}
