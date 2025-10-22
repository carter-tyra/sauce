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
            <a
              href={item.url}
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              <item.icon className="text-foreground-secondary text-xs tracking-[-0.03em]" />
              <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                {item.title}
              </span>
            </a>
          </HudSidebarMenuButton>
        </HudSidebarMenuItem>
      ))}
    </HudSidebarMenu>
  )
}
