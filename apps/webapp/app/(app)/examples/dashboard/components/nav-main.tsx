"use client"

import { type Icon } from "@tabler/icons-react"

import {
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarGroupLabel,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
} from "@/registry/sauce/ui/hud-sidebar-two"

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon?: Icon
  }[]
}) {
  return (
    <HudSidebarGroup>
      <HudSidebarGroupContent>
        <HudSidebarGroupLabel>Home</HudSidebarGroupLabel>
        <HudSidebarMenu>
          {items.map((item) => (
            <HudSidebarMenuItem key={item.title}>
              <HudSidebarMenuButton tooltip={item.title}>
                {item.icon && <item.icon />}
                <span>{item.title}</span>
              </HudSidebarMenuButton>
            </HudSidebarMenuItem>
          ))}
        </HudSidebarMenu>
      </HudSidebarGroupContent>
    </HudSidebarGroup>
  )
}
