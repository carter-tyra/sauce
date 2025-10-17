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
            <Link href="/">Home</Link>
          </HudBreadcrumbLink>
        </HudBreadcrumbItem>
        <HudBreadcrumbSeparator>
          <SlashIcon />
        </HudBreadcrumbSeparator>
        <HudBreadcrumbItem>
          <HudDropdownMenu>
            <HudDropdownMenuTrigger className="flex items-center gap-1 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5">
              Components
              <ChevronDownIcon />
            </HudDropdownMenuTrigger>
            <HudDropdownMenuContent align="start">
              <HudDropdownMenuItem>Documentation</HudDropdownMenuItem>
              <HudDropdownMenuItem>Themes</HudDropdownMenuItem>
              <HudDropdownMenuItem>GitHub</HudDropdownMenuItem>
            </HudDropdownMenuContent>
          </HudDropdownMenu>
        </HudBreadcrumbItem>
        <HudBreadcrumbSeparator>
          <SlashIcon />
        </HudBreadcrumbSeparator>
        <HudBreadcrumbItem>
          <HudBreadcrumbPage>HudBreadcrumb</HudBreadcrumbPage>
        </HudBreadcrumbItem>
      </HudBreadcrumbList>
    </HudBreadcrumb>
  )
}
