"use client"

import * as React from "react"
import Link from "next/link"

import { useMediaQuery } from "@/hooks/use-media-query"
import {
  HudBreadcrumb,
  HudBreadcrumbEllipsis,
  HudBreadcrumbItem,
  HudBreadcrumbLink,
  HudBreadcrumbList,
  HudBreadcrumbPage,
  HudBreadcrumbSeparator,
} from "@/registry/sauce/ui/hud-breadcrumb"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDrawer,
  HudDrawerClose,
  HudDrawerContent,
  HudDrawerDescription,
  HudDrawerFooter,
  HudDrawerHeader,
  HudDrawerTitle,
  HudDrawerTrigger,
} from "@/registry/sauce/ui/hud-drawer"
import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"

const items = [
  { href: "#", label: "Home" },
  { href: "#", label: "Documentation" },
  { href: "#", label: "Building Your Application" },
  { href: "#", label: "Data Fetching" },
  { label: "Caching and Revalidating" },
]

const ITEMS_TO_DISPLAY = 3

export default function BreadcrumbResponsive() {
  const [open, setOpen] = React.useState(false)
  const isDesktop = useMediaQuery("(min-width: 768px)")

  return (
    <HudBreadcrumb>
      <HudBreadcrumbList>
        <HudBreadcrumbItem>
          <HudBreadcrumbLink asChild>
            <Link href={items[0].href ?? "/"}>{items[0].label}</Link>
          </HudBreadcrumbLink>
        </HudBreadcrumbItem>
        <HudBreadcrumbSeparator />
        {items.length > ITEMS_TO_DISPLAY ? (
          <>
            <HudBreadcrumbItem>
              {isDesktop ? (
                <HudDropdownMenu open={open} onOpenChange={setOpen}>
                  <HudDropdownMenuTrigger
                    className="flex items-center gap-1"
                    aria-label="Toggle menu"
                  >
                    <HudBreadcrumbEllipsis className="size-4" />
                  </HudDropdownMenuTrigger>
                  <HudDropdownMenuContent align="start">
                    {items.slice(1, -2).map((item, index) => (
                      <HudDropdownMenuItem key={index}>
                        <Link href={item.href ? item.href : "#"}>
                          {item.label}
                        </Link>
                      </HudDropdownMenuItem>
                    ))}
                  </HudDropdownMenuContent>
                </HudDropdownMenu>
              ) : (
                <HudDrawer open={open} onOpenChange={setOpen}>
                  <HudDrawerTrigger aria-label="Toggle Menu">
                    <HudBreadcrumbEllipsis className="h-4 w-4" />
                  </HudDrawerTrigger>
                  <HudDrawerContent>
                    <HudDrawerHeader className="text-left">
                      <HudDrawerTitle>Navigate to</HudDrawerTitle>
                      <HudDrawerDescription>
                        HudSelect a page to navigate to.
                      </HudDrawerDescription>
                    </HudDrawerHeader>
                    <div className="grid gap-1 px-4">
                      {items.slice(1, -2).map((item, index) => (
                        <Link
                          key={index}
                          href={item.href ? item.href : "#"}
                          className="py-1 text-sm"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                    <HudDrawerFooter className="pt-4">
                      <HudDrawerClose asChild>
                        <HudButton variant="outline">Close</HudButton>
                      </HudDrawerClose>
                    </HudDrawerFooter>
                  </HudDrawerContent>
                </HudDrawer>
              )}
            </HudBreadcrumbItem>
            <HudBreadcrumbSeparator />
          </>
        ) : null}
        {items.slice(-ITEMS_TO_DISPLAY + 1).map((item, index) => (
          <HudBreadcrumbItem key={index}>
            {item.href ? (
              <>
                <HudBreadcrumbLink
                  asChild
                  className="max-w-20 truncate md:max-w-none"
                >
                  <Link href={item.href}>{item.label}</Link>
                </HudBreadcrumbLink>
                <HudBreadcrumbSeparator />
              </>
            ) : (
              <HudBreadcrumbPage className="max-w-20 truncate md:max-w-none">
                {item.label}
              </HudBreadcrumbPage>
            )}
          </HudBreadcrumbItem>
        ))}
      </HudBreadcrumbList>
    </HudBreadcrumb>
  )
}
