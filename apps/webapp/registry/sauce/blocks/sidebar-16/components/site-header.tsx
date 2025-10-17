"use client"

import { SidebarIcon } from "lucide-react"

import { SearchForm } from "@/registry/sauce/blocks/sidebar-16/components/search-form"
import {
  HudBreadcrumb,
  HudBreadcrumbItem,
  HudBreadcrumbLink,
  HudBreadcrumbList,
  HudBreadcrumbPage,
  HudBreadcrumbSeparator,
} from "@/registry/sauce/ui/hud-breadcrumb"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudSeparator } from "@/registry/sauce/ui/hud-separator"
import { useHudSidebar } from "@/registry/sauce/ui/hud-sidebar-two"

export function SiteHeader() {
  const { toggleSidebar } = useHudSidebar()

  return (
    <header className="bg-background sticky top-0 z-50 flex w-full items-center border-b">
      <div className="flex h-(--header-height) w-full items-center gap-2 px-4">
        <HudButton
          className="h-8 w-8"
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
        >
          <SidebarIcon />
        </HudButton>
        <HudSeparator orientation="vertical" className="mr-2 h-4" />
        <HudBreadcrumb className="hidden sm:block">
          <HudBreadcrumbList>
            <HudBreadcrumbItem>
              <HudBreadcrumbLink href="#">
                Building Your Application
              </HudBreadcrumbLink>
            </HudBreadcrumbItem>
            <HudBreadcrumbSeparator />
            <HudBreadcrumbItem>
              <HudBreadcrumbPage>Data Fetching</HudBreadcrumbPage>
            </HudBreadcrumbItem>
          </HudBreadcrumbList>
        </HudBreadcrumb>
        <SearchForm className="w-full sm:ml-auto sm:w-auto" />
      </div>
    </header>
  )
}
