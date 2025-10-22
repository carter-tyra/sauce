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
      <HudSidebarGroupLabel className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
        Platform
      </HudSidebarGroupLabel>
      <HudSidebarMenu>
        {items.map((item) => (
          <HudCollapsible key={item.title} asChild defaultOpen={item.isActive}>
            <HudSidebarMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
              <HudSidebarMenuButton
                asChild
                tooltip={item.title}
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
              {item.items?.length ? (
                <>
                  <HudCollapsibleTrigger
                    asChild
                    className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                  >
                    <HudSidebarMenuAction className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] data-[state=open]:rotate-90">
                      <ChevronRight className="text-foreground-secondary text-xs tracking-[-0.03em]" />
                      <span className="sr-only">Toggle</span>
                    </HudSidebarMenuAction>
                  </HudCollapsibleTrigger>
                  <HudCollapsibleContent className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                    <HudSidebarMenuSub className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                      {item.items?.map((subItem) => (
                        <HudSidebarMenuSubItem
                          key={subItem.title}
                          className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                        >
                          <HudSidebarMenuSubButton
                            asChild
                            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                          >
                            <a
                              href={subItem.url}
                              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                            >
                              <item.icon className="text-foreground-secondary text-xs tracking-[-0.03em]" />
                              <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                                {subItem.title}
                              </span>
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
