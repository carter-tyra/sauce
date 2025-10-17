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

export function BreadcrumbDemo() {
  return (
    <HudBreadcrumb>
      <HudBreadcrumbList>
        <HudBreadcrumbItem>
          <HudBreadcrumbLink href="/">Home</HudBreadcrumbLink>
        </HudBreadcrumbItem>
        <HudBreadcrumbSeparator />
        <HudBreadcrumbItem>
          <HudDropdownMenu>
            <HudDropdownMenuTrigger className="flex items-center gap-1">
              <HudBreadcrumbEllipsis className="h-4 w-4" />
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
          <HudBreadcrumbLink href="/docs/components">Components</HudBreadcrumbLink>
        </HudBreadcrumbItem>
        <HudBreadcrumbSeparator />
        <HudBreadcrumbItem>
          <HudBreadcrumbPage>Breadcrumb</HudBreadcrumbPage>
        </HudBreadcrumbItem>
      </HudBreadcrumbList>
    </HudBreadcrumb>
  )
}
