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
  HudSidebarMenuAction,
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
    icon: LucideIcon
    isActive?: boolean
    items?: {
      title: string
      url: string
    }[]
  }[]
}) {
  return (
    <HudSidebarGroup>
      <HudSidebarGroupLabel>Platform</HudSidebarGroupLabel>
      <HudSidebarMenu>
        {items.map((item) => (
          <HudCollapsible key={item.title} asChild defaultOpen={item.isActive}>
            <HudSidebarMenuItem>
              <HudSidebarMenuButton asChild tooltip={item.title}>
                <a href={item.url}>
                  <item.icon />
                  <span>{item.title}</span>
                </a>
              </HudSidebarMenuButton>
              {item.items?.length ? (
                <>
                  <HudCollapsibleTrigger asChild>
                    <HudSidebarMenuAction className="data-[state=open]:rotate-90">
                      <ChevronRight />
                      <span className="sr-only">Toggle</span>
                    </HudSidebarMenuAction>
                  </HudCollapsibleTrigger>
                  <HudCollapsibleContent>
                    <HudSidebarMenuSub>
                      {item.items?.map((subItem) => (
                        <HudSidebarMenuSubItem key={subItem.title}>
                          <HudSidebarMenuSubButton asChild>
                            <a href={subItem.url}>
                              <span>{subItem.title}</span>
                            </a>
                          </HudSidebarMenuSubButton>
                        </HudSidebarMenuSubItem>
                      ))}
                    </HudSidebarMenuSub>
                  </HudCollapsibleContent>
                </>
              ) : null}
            </HudSidebarMenuItem>
          </HudCollapsible>
        ))}
      </HudSidebarMenu>
    </HudSidebarGroup>
  )
}
