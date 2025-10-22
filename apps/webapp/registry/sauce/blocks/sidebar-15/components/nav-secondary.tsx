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
    <HudSidebarGroup
      {...props}
      className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
    >
      <HudSidebarGroupContent>
        <HudSidebarMenu>
          {items.map((item) => (
            <HudSidebarMenuItem
              key={item.title}
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              <HudSidebarMenuButton
                asChild
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                <a href={item.url}>
                  <item.icon className="text-foreground-secondary text-xs tracking-[-0.03em]" />
                  <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                    {item.title}
                  </span>
                </a>
              </HudSidebarMenuButton>
              {item.badge && (
                <HudSidebarMenuBadge className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  {item.badge}
                </HudSidebarMenuBadge>
              )}
            </HudSidebarMenuItem>
          ))}
        </HudSidebarMenu>
      </HudSidebarGroupContent>
    </HudSidebarGroup>
  )
}
