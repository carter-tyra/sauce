import React from "react"
import { type LucideIcon } from "lucide-react"

import {
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarMenu,
  HudSidebarMenuBadge,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
} from "@/registry/sauce/ui/hud-sidebar-two"

export function NavSecondary({
  items,
  ...props
}: {
  items: {
    title: string
    url: string
    icon: LucideIcon
    badge?: React.ReactNode
  }[]
} & React.ComponentPropsWithoutRef<typeof HudSidebarGroup>) {
  return (
    <HudSidebarGroup {...props}>
      <HudSidebarGroupContent>
        <HudSidebarMenu>
          {items.map((item) => (
            <HudSidebarMenuItem key={item.title}>
              <HudSidebarMenuButton asChild>
                <a href={item.url}>
                  <item.icon />
                  <span>{item.title}</span>
                </a>
              </HudSidebarMenuButton>
              {item.badge && <HudSidebarMenuBadge>{item.badge}</HudSidebarMenuBadge>}
            </HudSidebarMenuItem>
          ))}
        </HudSidebarMenu>
      </HudSidebarGroupContent>
    </HudSidebarGroup>
  )
}
