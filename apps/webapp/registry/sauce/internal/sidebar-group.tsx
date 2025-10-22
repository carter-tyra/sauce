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
            <HudSidebarGroupLabel className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
              Help
            </HudSidebarGroupLabel>
            <HudSidebarGroupContent>
              <HudSidebarMenu>
                <HudSidebarMenuItem>
                  <HudSidebarMenuButton className="font-mono text-xs tracking-[-0.03em]">
                    <LifeBuoyIcon className="text-foreground-secondary h-4 w-4" />
                    Support
                  </HudSidebarMenuButton>
                </HudSidebarMenuItem>
                <HudSidebarMenuItem>
                  <HudSidebarMenuButton className="font-mono text-xs tracking-[-0.03em]">
                    <SendIcon className="text-foreground-secondary h-4 w-4" />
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
