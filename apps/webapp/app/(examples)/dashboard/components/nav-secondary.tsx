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
                  <item.icon />
                  <span>{item.title}</span>
                </a>
              </HudSidebarMenuButton>
            </HudSidebarMenuItem>
          ))}
          <HudSidebarMenuItem className="group-data-[collapsible=icon]:hidden">
            <HudSidebarMenuButton asChild>
              <label>
                <IconBrightness />
                <span>Dark Mode</span>
                {mounted ? (
                  <HudSwitch
                    className="ml-auto"
                    checked={resolvedTheme !== "light"}
                    onCheckedChange={() =>
                      setTheme(resolvedTheme === "dark" ? "light" : "dark")
                    }
                  />
                ) : (
                  <HudSkeleton className="ml-auto h-4 w-8 " />
                )}
              </label>
            </HudSidebarMenuButton>
          </HudSidebarMenuItem>
        </HudSidebarMenu>
      </HudSidebarGroupContent>
    </HudSidebarGroup>
  )
}