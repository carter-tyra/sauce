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
      <HudSidebarGroupLabel className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
        Favorites
      </HudSidebarGroupLabel>
      <HudSidebarMenu>
        {favorites.map((item) => (
          <HudSidebarMenuItem key={item.name}>
            <HudSidebarMenuButton asChild>
              <a
                href={item.url}
                title={item.name}
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                <span className="text-foreground-secondary text-xs tracking-[-0.03em]">
                  {item.emoji}
                </span>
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
                className="w-56"
                side={isMobile ? "bottom" : "right"}
                align={isMobile ? "end" : "start"}
              >
                <HudDropdownMenuItem>
                  <StarOff className="text-foreground-secondary text-xs tracking-[-0.03em]" />
                  <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                    Remove from Favorites
                  </span>
                </HudDropdownMenuItem>
                <HudDropdownMenuSeparator />
                <HudDropdownMenuItem>
                  <Link className="text-foreground-secondary text-xs tracking-[-0.03em]" />
                  <span className="text-foreground-secondary text-xs tracking-[-0.03em]">
                    Copy Link
                  </span>
                </HudDropdownMenuItem>
                <HudDropdownMenuItem>
                  <ArrowUpRight className="text-foreground-secondary text-xs tracking-[-0.03em]" />
                  <span className="text-foreground-secondary text-xs tracking-[-0.03em]">
                    Open in New Tab
                  </span>
                </HudDropdownMenuItem>
                <HudDropdownMenuSeparator />
                <HudDropdownMenuItem>
                  <Trash2 className="text-foreground-secondary text-xs tracking-[-0.03em]" />
                  <span className="text-foreground-secondary text-xs tracking-[-0.03em]">
                    Delete
                  </span>
                </HudDropdownMenuItem>
              </HudDropdownMenuContent>
            </HudDropdownMenu>
          </HudSidebarMenuItem>
        ))}
        <HudSidebarMenuItem>
          <HudSidebarMenuButton className="text-foreground-secondary text-xs tracking-[-0.03em]">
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
