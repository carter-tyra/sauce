"use client"

import { useParams } from "next/navigation"

import {
  HudBreadcrumb,
  HudBreadcrumbItem,
  HudBreadcrumbLink,
  HudBreadcrumbList,
  HudBreadcrumbPage,
  HudBreadcrumbSeparator,
} from "@/registry/sauce/ui/hud-breadcrumb"

export function AppBreadcrumbs() {
  const params = useParams()
  const { name } = params

  if (!name) {
    return (
      <HudBreadcrumb>
        <HudBreadcrumbList>
          <HudBreadcrumbItem>
            <HudBreadcrumbPage>Kitchen Sink</HudBreadcrumbPage>
          </HudBreadcrumbItem>
        </HudBreadcrumbList>
      </HudBreadcrumb>
    )
  }

  return (
    <HudBreadcrumb>
      <HudBreadcrumbList>
        <HudBreadcrumbItem>
          <HudBreadcrumbLink href="/sink">Kitchen Sink</HudBreadcrumbLink>
        </HudBreadcrumbItem>
        <HudBreadcrumbSeparator className="hidden sm:flex" />
        <HudBreadcrumbItem className="hidden sm:block">
          <HudBreadcrumbPage className="capitalize">{name}</HudBreadcrumbPage>
        </HudBreadcrumbItem>
      </HudBreadcrumbList>
    </HudBreadcrumb>
  )
}