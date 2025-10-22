"use client"

import { ChevronRight, type LucideIcon } from "lucide-react"

import {
  HudCollapsible,
  HudCollapsibleContent,
  HudCollapsibleTrigger,
} from "@/registry/sauce/ui/hud-collapsible"
import {
  HudSidebarGroup,
  HudSidebarGroupLabel,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  HudSidebarMenuSub,
  HudSidebarMenuSubButton,
  HudSidebarMenuSubItem,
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
  return (
    <HudSidebarGroup>
      <HudSidebarGroupLabel className="font-mono text-xs uppercase tracking-[-0.03em] text-foreground-secondary">Platform</HudSidebarGroupLabel>
      <HudSidebarMenu>
        {items.map((item) => (
          <HudCollapsible
            key={item.title}
            asChild
            defaultOpen={item.isActive}
            className="group/collapsible font-mono text-foreground-secondary tracking-[-0.03em] text-xs"
          >
            <HudSidebarMenuItem className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
              <HudCollapsibleTrigger asChild className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                <HudSidebarMenuButton tooltip={item.title} className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                  {item.icon && <item.icon className="text-foreground-secondary tracking-[-0.03em] text-xs" />}
                  <span className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">{item.title}</span>
                  <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                </HudSidebarMenuButton>
              </HudCollapsibleTrigger>
              <HudCollapsibleContent className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                <HudSidebarMenuSub className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                  {item.items?.map((subItem) => (
                    <HudSidebarMenuSubItem key={subItem.title} className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                      <HudSidebarMenuSubButton asChild className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                        <a href={subItem.url} className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                          <span className="font-mono text-xs uppercase tracking-[-0.03em] text-foreground-secondary">{subItem.title}</span>
                        </a>
                      </HudSidebarMenuSubButton>
                    </HudSidebarMenuSubItem>
                  ))}
                </HudSidebarMenuSub>
              </HudCollapsibleContent>
            </HudSidebarMenuItem>
          </HudCollapsible>
        ))}
      </HudSidebarMenu>
    </HudSidebarGroup>
  )
}
