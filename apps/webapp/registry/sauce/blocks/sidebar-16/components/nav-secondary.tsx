import * as React from "react"
import { type LucideIcon } from "lucide-react"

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
    icon: LucideIcon
  }[]
} & React.ComponentPropsWithoutRef<typeof HudSidebarGroup>) {
  return (
    <HudSidebarGroup {...props}>
      <HudSidebarGroupContent>
        <HudSidebarMenu>
          {items.map((item) => (
            <HudSidebarMenuItem
              key={item.title}
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              <HudSidebarMenuButton
                asChild
                size="sm"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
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
      </HudSidebarGroupContent>
    </HudSidebarGroup>
  )
}
