import Link from "next/link"
import { ChevronDownIcon, SlashIcon } from "lucide-react"

import {
  HudBreadcrumb,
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

export default function BreadcrumbWithDropdown() {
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
          <HudDropdownMenu>
            <HudDropdownMenuTrigger className="text-foreground-secondary flex items-center gap-1 font-mono text-xs tracking-[-0.03em] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5">
              Components
              <ChevronDownIcon />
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
        <HudBreadcrumbSeparator>
          <SlashIcon />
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
