"use client"

import { ChevronDownIcon, LifeBuoyIcon, SendIcon } from "lucide-react"

import {
  HudCollapsible,
  HudCollapsibleContent,
  HudCollapsibleTrigger,
} from "@/registry/sauce/ui/hud-collapsible"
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
          <HudCollapsible defaultOpen className="group/collapsible">
            <HudSidebarGroup>
              <HudSidebarGroupLabel
                asChild
                className="hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-sm"
              >
                <HudCollapsibleTrigger>
                  Help
                  <ChevronDownIcon className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
                </HudCollapsibleTrigger>
              </HudSidebarGroupLabel>
              <HudCollapsibleContent>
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
              </HudCollapsibleContent>
            </HudSidebarGroup>
          </HudCollapsible>
        </HudSidebarContent>
      </HudSidebar>
    </HudSidebarProvider>
  )
}
