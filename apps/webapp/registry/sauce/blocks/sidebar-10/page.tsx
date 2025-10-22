import { AppSidebar } from "@/registry/sauce/blocks/sidebar-10/components/app-sidebar"
import { NavActions } from "@/registry/sauce/blocks/sidebar-10/components/nav-actions"
import {
  HudBreadcrumb,
  HudBreadcrumbItem,
  HudBreadcrumbList,
  HudBreadcrumbPage,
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
        <header className="flex h-14 shrink-0 items-center gap-2">
          <div className="flex flex-1 items-center gap-2 px-3">
            <HudSidebarTrigger className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]" />
            <HudSeparator
              orientation="vertical"
              className="text-foreground-secondary mr-2 data-[orientation=vertical]:h-4"
            />
            <HudBreadcrumb>
              <HudBreadcrumbList>
                <HudBreadcrumbItem>
                  <HudBreadcrumbPage className="text-foreground-secondary line-clamp-1 font-mono text-xs tracking-[-0.03em]">
                    Project Management & Task Tracking
                  </HudBreadcrumbPage>
                </HudBreadcrumbItem>
              </HudBreadcrumbList>
            </HudBreadcrumb>
          </div>
          <div className="ml-auto px-3">
            <NavActions />
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 px-4 py-10">
          <div className="bg-muted/50 mx-auto h-24 w-full max-w-3xl rounded-none" />
          <div className="bg-muted/50 mx-auto h-full w-full max-w-3xl rounded-none" />
        </div>
      </HudSidebarInset>
    </HudSidebarProvider>
  )
}
