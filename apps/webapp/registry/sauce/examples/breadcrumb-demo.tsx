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
          <HudDropdownMenu>
            <HudDropdownMenuTrigger className="flex items-center gap-1">
              <HudBreadcrumbEllipsis className="size-4" />
              <span className="sr-only">Toggle menu</span>
            </HudDropdownMenuTrigger>
            <HudDropdownMenuContent align="start">
              <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Documentation
              </HudDropdownMenuItem>
              <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Themes
              </HudDropdownMenuItem>
              <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                GitHub
              </HudDropdownMenuItem>
            </HudDropdownMenuContent>
          </HudDropdownMenu>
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
