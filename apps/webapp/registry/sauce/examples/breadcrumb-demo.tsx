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
import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"

export default function BreadcrumbDemo() {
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
          <HudDropdownMenu>
            <HudDropdownMenuTrigger className="flex items-center gap-1">
              <HudBreadcrumbEllipsis className="size-4" />
              <span className="sr-only">Toggle menu</span>
            </HudDropdownMenuTrigger>
            <HudDropdownMenuContent align="start">
              <HudDropdownMenuItem>Documentation</HudDropdownMenuItem>
              <HudDropdownMenuItem>Themes</HudDropdownMenuItem>
              <HudDropdownMenuItem>GitHub</HudDropdownMenuItem>
            </HudDropdownMenuContent>
          </HudDropdownMenu>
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
