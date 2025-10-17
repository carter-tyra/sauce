"use client"

import { LifeBuoyIcon, SendIcon } from "lucide-react"

import {
  HudSidebar,
  HudSidebarContent,
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarGroupLabel,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  HudSidebarProvider,
} from "@/registry/sauce/ui/hud-sidebar-two"

export default function AppSidebar() {
  return (
    <HudSidebarProvider>
      <HudSidebar>
        <HudSidebarContent>
          <HudSidebarGroup>
            <HudSidebarGroupLabel>Help</HudSidebarGroupLabel>
            <HudSidebarGroupContent>
              <HudSidebarMenu>
                <HudSidebarMenuItem>
                  <HudSidebarMenuButton>
                    <LifeBuoyIcon />
                    Support
                  </HudSidebarMenuButton>
                </HudSidebarMenuItem>
                <HudSidebarMenuItem>
                  <HudSidebarMenuButton>
                    <SendIcon />
                    Feedback
                  </HudSidebarMenuButton>
                </HudSidebarMenuItem>
              </HudSidebarMenu>
            </HudSidebarGroupContent>
          </HudSidebarGroup>
        </HudSidebarContent>
      </HudSidebar>
    </HudSidebarProvider>
  )
}
