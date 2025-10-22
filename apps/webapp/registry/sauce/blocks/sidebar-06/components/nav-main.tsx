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
                <HudSidebarMenuButton className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  {item.title}{" "}
                  <MoreHorizontal className="text-foreground-secondary ml-auto size-4" />
                </HudSidebarMenuButton>
              </HudDropdownMenuTrigger>
              {item.items?.length ? (
                <HudDropdownMenuContent
                  side={isMobile ? "bottom" : "right"}
                  align={isMobile ? "end" : "start"}
                  className="text-foreground-secondary min-w-56 font-mono text-xs tracking-[-0.03em]"
                >
                  {item.items.map((item) => (
                    <HudDropdownMenuItem asChild key={item.title}>
                      <a
                        href={item.url}
                        className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                      >
                        {item.title}
                      </a>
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
