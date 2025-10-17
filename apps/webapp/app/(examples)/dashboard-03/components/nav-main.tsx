"use client"

import { usePathname } from "next/navigation"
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
    disabled?: boolean
  }[]
}) {
  const pathname = usePathname()

  return (
    <HudSidebarGroup>
      <HudSidebarGroupLabel>Dashboard</HudSidebarGroupLabel>
      <HudSidebarMenu>
        {items.map((item) => (
          <HudCollapsible key={item.title} asChild defaultOpen={item.isActive}>
            <HudSidebarMenuItem>
              <HudSidebarMenuButton
                asChild
                tooltip={item.title}
                isActive={pathname === item.url}
                disabled={item.disabled}
              >
                <a
                  href={item.disabled ? "#" : item.url}
                  data-disabled={item.disabled}
                  className="data-[disabled=true]:opacity-50"
                >
                  <item.icon className="text-muted-foreground" />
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