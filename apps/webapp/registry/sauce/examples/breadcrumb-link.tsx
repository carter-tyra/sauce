import Link from "next/link"

import {
  HudBreadcrumb,
  HudBreadcrumbItem,
  HudBreadcrumbLink,
  HudBreadcrumbList,
  HudBreadcrumbPage,
  HudBreadcrumbSeparator,
} from "@/registry/sauce/ui/hud-breadcrumb"

export default function BreadcrumbWithCustomSeparator() {
  return (
    <HudBreadcrumb>
      <HudBreadcrumbList>
        <HudBreadcrumbItem>
          <HudBreadcrumbLink asChild>
            <Link href="/">Home</Link>
          </HudBreadcrumbLink>
        </HudBreadcrumbItem>
        <HudBreadcrumbSeparator />
        <HudBreadcrumbItem>
          <HudBreadcrumbLink asChild>
            <Link href="/components">Components</Link>
          </HudBreadcrumbLink>
        </HudBreadcrumbItem>
        <HudBreadcrumbSeparator />
        <HudBreadcrumbItem>
          <HudBreadcrumbPage>HudBreadcrumb</HudBreadcrumbPage>
        </HudBreadcrumbItem>
      </HudBreadcrumbList>
    </HudBreadcrumb>
  )
}
