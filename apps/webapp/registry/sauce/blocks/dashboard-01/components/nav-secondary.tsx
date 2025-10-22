"use client"

import * as React from "react"
import { type Icon } from "@tabler/icons-react"

import {
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarMenu,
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
    icon: Icon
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
                  <item.icon className="text-foreground-secondary size-4" />
                  <span className="text-foreground-secondary font-mono text-[11px] tracking-[-0.03em] uppercase">
                    {item.title}
                  </span>
                </a>
              </HudSidebarMenuButton>
            </HudSidebarMenuItem>
          ))}
        </HudSidebarMenu>
      </HudSidebarGroupContent>
    </HudSidebarGroup>
  )
}
