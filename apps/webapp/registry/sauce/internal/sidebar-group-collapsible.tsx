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
                <HudCollapsibleTrigger className="font-mono text-xs tracking-[-0.03em]">
                  Help
                  <ChevronDownIcon className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
                </HudCollapsibleTrigger>
              </HudSidebarGroupLabel>
              <HudCollapsibleContent>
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
              </HudCollapsibleContent>
            </HudSidebarGroup>
          </HudCollapsible>
        </HudSidebarContent>
      </HudSidebar>
    </HudSidebarProvider>
  )
}
