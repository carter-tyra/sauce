import { AppSidebar } from "@/registry/sauce/blocks/sidebar-07/components/app-sidebar"
import {
  HudBreadcrumb,
  HudBreadcrumbItem,
  HudBreadcrumbLink,
  HudBreadcrumbList,
  HudBreadcrumbPage,
  HudBreadcrumbSeparator,
} from "@/registry/sauce/ui/hud-breadcrumb"
import { HudSeparator } from "@/registry/sauce/ui/hud-separator"
import {
  HudSidebarInset,
  HudSidebarProvider,
  HudSidebarTrigger,
} from "@/registry/sauce/ui/hud-sidebar-two"

export default function Page() {
  return (
    <HudSidebarProvider>
      <AppSidebar />
      <HudSidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/hud-sidebar-two-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <HudSidebarTrigger className="text-foreground-secondary -ml-1" />
            <HudSeparator
              orientation="vertical"
              className="text-foreground-secondary mr-2 data-[orientation=vertical]:h-4"
            />
            <HudBreadcrumb>
              <HudBreadcrumbList>
                <HudBreadcrumbItem className="hidden md:block">
                  <HudBreadcrumbLink
                    href="#"
                    className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                  >
                    Building Your Application
                  </HudBreadcrumbLink>
                </HudBreadcrumbItem>
                <HudBreadcrumbSeparator className="text-foreground-secondary hidden md:block" />
                <HudBreadcrumbItem>
                  <HudBreadcrumbPage className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                    Data Fetching
                  </HudBreadcrumbPage>
                </HudBreadcrumbItem>
              </HudBreadcrumbList>
            </HudBreadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="grid auto-rows-min gap-4 md:grid-cols-3">
            <div className="bg-muted/50 aspect-video rounded-none" />
            <div className="bg-muted/50 aspect-video rounded-none" />
            <div className="bg-muted/50 aspect-video rounded-none" />
          </div>
          <div className="bg-muted/50 min-h-[100vh] flex-1 rounded-none md:min-h-min" />
        </div>
      </HudSidebarInset>
    </HudSidebarProvider>
  )
}
