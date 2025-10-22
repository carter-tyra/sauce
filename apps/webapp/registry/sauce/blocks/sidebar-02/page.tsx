import { AppSidebar } from "@/registry/sauce/blocks/sidebar-02/components/app-sidebar"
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
        <header className="bg-background sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <HudSidebarTrigger className="text-foreground-secondary -ml-1" />
          <HudSeparator
            orientation="vertical"
            className="text-foreground-secondary mr-2 h-4"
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
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          {Array.from({ length: 24 }).map((_, index) => (
            <div
              key={index}
              className="bg-muted/50 aspect-video h-12 w-full rounded-none"
            />
          ))}
        </div>
      </HudSidebarInset>
    </HudSidebarProvider>
  )
}
