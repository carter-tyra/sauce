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
            <Link
              href="/"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              Home
            </Link>
          </HudBreadcrumbLink>
        </HudBreadcrumbItem>
        <HudBreadcrumbSeparator />
        <HudBreadcrumbItem>
          <HudBreadcrumbEllipsis />
        </HudBreadcrumbItem>
        <HudBreadcrumbSeparator />
        <HudBreadcrumbItem>
          <HudBreadcrumbLink asChild>
            <Link
              href="/docs/components"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              Components
            </Link>
          </HudBreadcrumbLink>
        </HudBreadcrumbItem>
        <HudBreadcrumbSeparator />
        <HudBreadcrumbItem>
          <HudBreadcrumbPage className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            HudBreadcrumb
          </HudBreadcrumbPage>
        </HudBreadcrumbItem>
      </HudBreadcrumbList>
    </HudBreadcrumb>
  )
}
