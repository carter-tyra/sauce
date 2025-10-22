"use client"

import { IconCirclePlusFilled, IconMail, type Icon } from "@tabler/icons-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudSidebarGroup,
  HudSidebarGroupContent,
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
    icon?: Icon
  }[]
}) {
  return (
    <HudSidebarGroup>
      <HudSidebarGroupContent className="flex flex-col gap-2">
        <HudSidebarMenu>
          <HudSidebarMenuItem className="flex items-center gap-2">
            <HudSidebarMenuButton
              tooltip="Quick Create"
              className="bg-accent text-foreground-primary hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground min-w-8 duration-200 ease-linear"
            >
              <IconCirclePlusFilled className="text-foreground-secondary" />
              <span className="text-foreground-secondary font-mono text-[11px] tracking-[-0.03em] uppercase">
                Quick Create
              </span>
            </HudSidebarMenuButton>
            <HudButton
              size="icon"
              className="border-border text-foreground-secondary size-8 border group-data-[collapsible=icon]:opacity-0"
              variant="outline"
            >
              <IconMail className="text-foreground-secondary size-4" />
              <span className="sr-only">Inbox</span>
            </HudButton>
          </HudSidebarMenuItem>
        </HudSidebarMenu>
        <HudSidebarMenu>
          {items.map((item) => (
            <HudSidebarMenuItem key={item.title}>
              <HudSidebarMenuButton tooltip={item.title}>
                {item.icon && (
                  <item.icon className="text-foreground-secondary size-4" />
                )}
                <span className="text-foreground-secondary font-mono text-[11px] uppercase">
                  {item.title}
                </span>
              </HudSidebarMenuButton>
            </HudSidebarMenuItem>
          ))}
        </HudSidebarMenu>
      </HudSidebarGroupContent>
    </HudSidebarGroup>
  )
}
