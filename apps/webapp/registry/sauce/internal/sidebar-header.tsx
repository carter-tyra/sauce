"use client"

import { ChevronDownIcon } from "lucide-react"

import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"
import {
  HudSidebar,
  HudSidebarHeader,
  HudSidebarInset,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  HudSidebarProvider,
  HudSidebarTrigger,
} from "@/registry/sauce/ui/hud-sidebar-two"

export default function AppSidebar() {
  return (
    <HudSidebarProvider>
      <HudSidebar>
        <HudSidebarHeader>
          <HudSidebarMenu>
            <HudSidebarMenuItem>
              <HudDropdownMenu>
                <HudDropdownMenuTrigger asChild>
                  <HudSidebarMenuButton className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground font-mono text-xs tracking-[-0.03em]">
                    Select Workspace
                    <ChevronDownIcon className="ml-auto" />
                  </HudSidebarMenuButton>
                </HudDropdownMenuTrigger>
                <HudDropdownMenuContent className="w-(--radix-popper-anchor-width)">
                  <HudDropdownMenuItem>
                    <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                      Acme Inc
                    </span>
                  </HudDropdownMenuItem>
                  <HudDropdownMenuItem>
                    <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                      Acme Corp.
                    </span>
                  </HudDropdownMenuItem>
                </HudDropdownMenuContent>
              </HudDropdownMenu>
            </HudSidebarMenuItem>
          </HudSidebarMenu>
        </HudSidebarHeader>
      </HudSidebar>
      <HudSidebarInset>
        <header className="flex h-12 items-center justify-between px-4">
          <HudSidebarTrigger />
        </header>
      </HudSidebarInset>
    </HudSidebarProvider>
  )
}
