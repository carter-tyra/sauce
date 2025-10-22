"use client"

import {
  IconDots,
  IconFolder,
  IconShare3,
  IconTrash,
  type Icon,
} from "@tabler/icons-react"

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

export function NavDocuments({
  items,
}: {
  items: {
    name: string
    url: string
    icon: Icon
  }[]
}) {
  const { isMobile } = useHudSidebar()

  return (
    <HudSidebarGroup className="group-data-[collapsible=icon]:hidden">
      <HudSidebarGroupLabel className="font-mono tracking-[-0.03em] text-xs text-foreground-secondary">Documents</HudSidebarGroupLabel>
      <HudSidebarMenu>
        {items.map((item) => (
          <HudSidebarMenuItem key={item.name}>
            <HudSidebarMenuButton asChild>
              <a href={item.url}>
                <item.icon className="text-foreground-secondary" />
                <span className="font-mono tracking-[-0.03em] text-xs text-foreground-secondary">{item.name}</span>
              </a>
            </HudSidebarMenuButton>
            <HudDropdownMenu>
              <HudDropdownMenuTrigger asChild>
                <HudSidebarMenuAction
                  showOnHover
                  className="data-[state=open]:bg-accent "
                >
                  <IconDots className="text-foreground-secondary" />
                  <span className="sr-only">More</span>
                </HudSidebarMenuAction>
              </HudDropdownMenuTrigger>
              <HudDropdownMenuContent
                className="w-24 text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
                side={isMobile ? "bottom" : "right"}
                align={isMobile ? "end" : "start"}
              >
                <HudDropdownMenuItem>
                  <IconFolder className="text-foreground-secondary" />
                  <span className="font-mono tracking-[-0.03em] text-xs text-foreground-secondary">Open</span>
                </HudDropdownMenuItem>
                <HudDropdownMenuItem>
                  <IconShare3 className="text-foreground-secondary" />
                  <span className="font-mono tracking-[-0.03em] text-xs text-foreground-secondary">Share</span>
                </HudDropdownMenuItem>
                <HudDropdownMenuSeparator />
                <HudDropdownMenuItem variant="destructive">
                  <IconTrash className="text-foreground-secondary" />
                  <span className="font-mono tracking-[-0.03em] text-xs text-foreground-secondary">Delete</span>
                </HudDropdownMenuItem>
              </HudDropdownMenuContent>
            </HudDropdownMenu>
          </HudSidebarMenuItem>
        ))}
        <HudSidebarMenuItem>
          <HudSidebarMenuButton className="text-foreground-secondary">
            <IconDots className="text-foreground-secondary" />
            <span className="font-mono tracking-[-0.03em] text-xs text-foreground-secondary">More</span>
          </HudSidebarMenuButton>
        </HudSidebarMenuItem>
      </HudSidebarMenu>
    </HudSidebarGroup>
  )
}