"use client"

import { type LucideIcon } from "lucide-react"

import {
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
    icon: LucideIcon
    isActive?: boolean
  }[]
}) {
  return (
    <HudSidebarMenu>
      {items.map((item) => (
        <HudSidebarMenuItem key={item.title}>
          <HudSidebarMenuButton asChild isActive={item.isActive}>
            <a href={item.url}>
              <item.icon />
              <span>{item.title}</span>
            </a>
          </HudSidebarMenuButton>
        </HudSidebarMenuItem>
      ))}
    </HudSidebarMenu>
  )
}
