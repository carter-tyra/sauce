"use client"

import * as React from "react"
import { IconBrightness, type Icon } from "@tabler/icons-react"
import { useTheme } from "next-themes"

import {
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
} from "@/registry/sauce/ui/hud-sidebar-two"
import { HudSkeleton } from "@/registry/sauce/ui/hud-skeleton"
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"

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
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <HudSidebarGroup {...props}>
      <HudSidebarGroupContent>
        <HudSidebarMenu>
          {items.map((item) => (
            <HudSidebarMenuItem key={item.title}>
              <HudSidebarMenuButton asChild>
                <a href={item.url}>
                  <item.icon className="text-foreground-secondary" />
                  <span className="font-mono text-sm tracking-[-0.03em] text-foreground-secondary">{item.title}</span>
                </a>
              </HudSidebarMenuButton>
            </HudSidebarMenuItem>
          ))}
          <HudSidebarMenuItem className="group-data-[collapsible=icon]:hidden">
            <HudSidebarMenuButton asChild>
              <label className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs flex items-center gap-2">
                <IconBrightness className="text-foreground-secondary" />
                <span className="text-foreground-secondary text-xs font-mono">Dark Mode</span>
                {mounted ? (
                  <HudSwitch
                    className="ml-auto text-foreground-secondary"
                    checked={resolvedTheme !== "light"}
                    onCheckedChange={() =>
                      setTheme(resolvedTheme === "dark" ? "light" : "dark")
                    }
                  />
                ) : (
                  <HudSkeleton className="ml-auto h-4 w-8 text-foreground-secondary" />
                )}
              </label>
            </HudSidebarMenuButton>
          </HudSidebarMenuItem>
        </HudSidebarMenu>
      </HudSidebarGroupContent>
    </HudSidebarGroup>
  )
}