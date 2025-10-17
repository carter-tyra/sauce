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
                  <HudSidebarMenuButton className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
                    Username
                    <ChevronUpIcon className="ml-auto" />
                  </HudSidebarMenuButton>
                </HudDropdownMenuTrigger>
                <HudDropdownMenuContent
                  side="top"
                  className="w-(--radix-popper-anchor-width)"
                >
                  <HudDropdownMenuItem>
                    <span>Account</span>
                  </HudDropdownMenuItem>
                  <HudDropdownMenuItem>
                    <span>Billing</span>
                  </HudDropdownMenuItem>
                  <HudDropdownMenuItem>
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
