"use client"

import { Fragment, useMemo } from "react"
import { usePathname } from "next/navigation"
import { SidebarIcon } from "lucide-react"

import { ThemeSelector } from "@/components/theme-selector"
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
import { ModeToggle } from "@/app/(examples)/dashboard-03/components/mode-toggle"
import { NavUser } from "@/app/(examples)/dashboard-03/components/nav-user"

export function SiteHeader() {
  const { toggleSidebar } = useHudSidebar()
  const pathname = usePathname()

  // Faux breadcrumbs for demo.
  const breadcrumbs = useMemo(() => {
    return pathname
      .split("/")
      .filter((path) => path !== "")
      .map((path, index, array) => ({
        label: path,
        href: `/${array.slice(0, index + 1).join("/")}`,
      }))
  }, [pathname])

  return (
    <header
      data-slot="site-header"
      className="bg-background sticky top-0 z-50 flex w-full items-center border-b"
    >
      <div className="flex h-(--header-height) w-full items-center gap-2 px-2 pr-4">
        <HudButton
          variant="ghost"
          size="sm"
          onClick={toggleSidebar}
          className="gap-2.5 has-[>svg]:px-2"
        >
          <SidebarIcon className="text-foreground-secondary" />
          <span className="truncate font-medium font-mono text-sm tracking-[-0.03em] text-foreground-secondary">Acme Inc</span>
        </HudButton>
        <HudSeparator
          orientation="vertical"
          className="mr-2 data-[orientation=vertical]:h-4 bg-foreground-secondary"
        />
        <HudBreadcrumb className="hidden sm:block text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
          <HudBreadcrumbList>
            <HudBreadcrumbItem>
              <HudBreadcrumbLink href="/" className="capitalize text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                Home
              </HudBreadcrumbLink>
            </HudBreadcrumbItem>
            <HudBreadcrumbSeparator />
            {breadcrumbs.map((breadcrumb, index) =>
              index === breadcrumbs.length - 1 ? (
                <HudBreadcrumbItem key={index}>
                  <HudBreadcrumbPage className="capitalize text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                    {breadcrumb.label}
                  </HudBreadcrumbPage>
                </HudBreadcrumbItem>
              ) : (
                <Fragment key={index}>
                  <HudBreadcrumbItem>
                    <HudBreadcrumbLink
                      href={breadcrumb.href}
                      className="capitalize text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
                    >
                      {breadcrumb.label}
                    </HudBreadcrumbLink>
                  </HudBreadcrumbItem>
                  <HudBreadcrumbSeparator />
                </Fragment>
              )
            )}
          </HudBreadcrumbList>
        </HudBreadcrumb>
        <div className="ml-auto flex items-center gap-2">
          <SearchForm className="w-fullsm:w-auto" />
          <ThemeSelector />
          <ModeToggle />
          <NavUser
            user={{
              name: "Rick Anstley",
              email: "m@example.com",
              avatar: "/avatars/shadcn.jpg",
            }}
          />
        </div>
      </div>
    </header>
  )
}