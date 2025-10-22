"use client"

import { ChevronUpIcon } from "lucide-react"

import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"
import {
  HudSidebar,
  HudSidebarContent,
  HudSidebarFooter,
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
        <HudSidebarHeader />
        <HudSidebarContent />
        <HudSidebarFooter>
          <HudSidebarMenu>
            <HudSidebarMenuItem>
              <HudDropdownMenu>
                <HudDropdownMenuTrigger asChild>
                  <HudSidebarMenuButton className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground font-mono text-xs tracking-[-0.03em]">
                    Username
                    <ChevronUpIcon className="text-foreground-secondary ml-auto h-4 w-4" />
                  </HudSidebarMenuButton>
                </HudDropdownMenuTrigger>
                <HudDropdownMenuContent
                  side="top"
                  className="w-(--radix-popper-anchor-width)"
                >
                  <HudDropdownMenuItem className="font-mono text-xs tracking-[-0.03em]">
                    <span>Account</span>
                  </HudDropdownMenuItem>
                  <HudDropdownMenuItem className="font-mono text-xs tracking-[-0.03em]">
                    <span>Billing</span>
                  </HudDropdownMenuItem>
                  <HudDropdownMenuItem className="font-mono text-xs tracking-[-0.03em]">
                    <span>Sign out</span>
                  </HudDropdownMenuItem>
                </HudDropdownMenuContent>
              </HudDropdownMenu>
            </HudSidebarMenuItem>
          </HudSidebarMenu>
        </HudSidebarFooter>
      </HudSidebar>
      <HudSidebarInset>
        <header className="flex h-12 items-center justify-between px-4">
          <HudSidebarTrigger />
        </header>
      </HudSidebarInset>
    </HudSidebarProvider>
  )
}
