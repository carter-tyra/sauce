"use client"

import { MoreHorizontal, type LucideIcon } from "lucide-react"

import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"
import {
  HudSidebarGroup,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  useHudSidebar,
} from "@/registry/sauce/ui/hud-sidebar-two"

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon?: LucideIcon
    isActive?: boolean
    items?: {
      title: string
      url: string
    }[]
  }[]
}) {
  const { isMobile } = useHudSidebar()

  return (
    <HudSidebarGroup>
      <HudSidebarMenu>
        {items.map((item) => (
          <HudDropdownMenu key={item.title}>
            <HudSidebarMenuItem>
              <HudDropdownMenuTrigger asChild>
                <HudSidebarMenuButton className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
                  {item.title} <MoreHorizontal className="ml-auto" />
                </HudSidebarMenuButton>
              </HudDropdownMenuTrigger>
              {item.items?.length ? (
                <HudDropdownMenuContent
                  side={isMobile ? "bottom" : "right"}
                  align={isMobile ? "end" : "start"}
                  className="min-w-56 "
                >
                  {item.items.map((item) => (
                    <HudDropdownMenuItem asChild key={item.title}>
                      <a href={item.url}>{item.title}</a>
                    </HudDropdownMenuItem>
                  ))}
                </HudDropdownMenuContent>
              ) : null}
            </HudSidebarMenuItem>
          </HudDropdownMenu>
        ))}
      </HudSidebarMenu>
    </HudSidebarGroup>
  )
}
