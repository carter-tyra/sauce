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
            className="group/collapsible"
          >
            <HudSidebarMenuItem>
              <HudCollapsibleTrigger asChild>
                <HudSidebarMenuButton tooltip={item.title}>
                  {item.icon && <item.icon />}
                  <span className="font-mono text-xs uppercase tracking-[-0.03em] text-foreground">{item.title}</span>
                  <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                </HudSidebarMenuButton>
              </HudCollapsibleTrigger>
              <HudCollapsibleContent>
                <HudSidebarMenuSub>
                  {item.items?.map((subItem) => (
                    <HudSidebarMenuSubItem key={subItem.title}>
                      <HudSidebarMenuSubButton asChild>
                        <a href={subItem.url}>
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
