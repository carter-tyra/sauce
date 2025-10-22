import Link from "next/link"
import { SlashIcon } from "lucide-react"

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
            <Link
              href="/"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              Home
            </Link>
          </HudBreadcrumbLink>
        </HudBreadcrumbItem>
        <HudBreadcrumbSeparator>
          <SlashIcon className="text-foreground-secondary" />
        </HudBreadcrumbSeparator>
        <HudBreadcrumbItem>
          <HudBreadcrumbLink asChild>
            <Link
              href="/components"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              Components
            </Link>
          </HudBreadcrumbLink>
        </HudBreadcrumbItem>
        <HudBreadcrumbSeparator>
          <SlashIcon className="text-foreground-secondary" />
        </HudBreadcrumbSeparator>
        <HudBreadcrumbItem>
          <HudBreadcrumbPage className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            HudBreadcrumb
          </HudBreadcrumbPage>
        </HudBreadcrumbItem>
      </HudBreadcrumbList>
    </HudBreadcrumb>
  )
}
