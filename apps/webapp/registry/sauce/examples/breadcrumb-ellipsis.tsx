import Link from "next/link"

import {
  HudBreadcrumb,
  HudBreadcrumbEllipsis,
  HudBreadcrumbItem,
  HudBreadcrumbLink,
  HudBreadcrumbList,
  HudBreadcrumbPage,
  HudBreadcrumbSeparator,
} from "@/registry/sauce/ui/hud-breadcrumb"

export default function BreadcrumbCollapsed() {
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
          <HudBreadcrumbEllipsis />
        </HudBreadcrumbItem>
        <HudBreadcrumbSeparator />
        <HudBreadcrumbItem>
          <HudBreadcrumbLink asChild>
            <Link href="/docs/components">Components</Link>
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
