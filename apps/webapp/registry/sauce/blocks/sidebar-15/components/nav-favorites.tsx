"use client"

import {
  ArrowUpRight,
  Link,
  MoreHorizontal,
  StarOff,
  Trash2,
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

export function NavFavorites({
  favorites,
}: {
  favorites: {
    name: string
    url: string
    emoji: string
  }[]
}) {
  const { isMobile } = useHudSidebar()

  return (
    <HudSidebarGroup className="group-data-[collapsible=icon]:hidden">
      <HudSidebarGroupLabel>Favorites</HudSidebarGroupLabel>
      <HudSidebarMenu>
        {favorites.map((item) => (
          <HudSidebarMenuItem key={item.name}>
            <HudSidebarMenuButton asChild>
              <a href={item.url} title={item.name}>
                <span>{item.emoji}</span>
                <span>{item.name}</span>
              </a>
            </HudSidebarMenuButton>
            <HudDropdownMenu>
              <HudDropdownMenuTrigger asChild>
                <HudSidebarMenuAction showOnHover>
                  <MoreHorizontal />
                  <span className="sr-only">More</span>
                </HudSidebarMenuAction>
              </HudDropdownMenuTrigger>
              <HudDropdownMenuContent
                className="w-56 "
                side={isMobile ? "bottom" : "right"}
                align={isMobile ? "end" : "start"}
              >
                <HudDropdownMenuItem>
                  <StarOff className="text-muted-foreground" />
                  <span>Remove from Favorites</span>
                </HudDropdownMenuItem>
                <HudDropdownMenuSeparator />
                <HudDropdownMenuItem>
                  <Link className="text-muted-foreground" />
                  <span>Copy Link</span>
                </HudDropdownMenuItem>
                <HudDropdownMenuItem>
                  <ArrowUpRight className="text-muted-foreground" />
                  <span>Open in New Tab</span>
                </HudDropdownMenuItem>
                <HudDropdownMenuSeparator />
                <HudDropdownMenuItem>
                  <Trash2 className="text-muted-foreground" />
                  <span>Delete</span>
                </HudDropdownMenuItem>
              </HudDropdownMenuContent>
            </HudDropdownMenu>
          </HudSidebarMenuItem>
        ))}
        <HudSidebarMenuItem>
          <HudSidebarMenuButton className="text-sidebar-foreground/70">
            <MoreHorizontal />
            <span>More</span>
          </HudSidebarMenuButton>
        </HudSidebarMenuItem>
      </HudSidebarMenu>
    </HudSidebarGroup>
  )
}
