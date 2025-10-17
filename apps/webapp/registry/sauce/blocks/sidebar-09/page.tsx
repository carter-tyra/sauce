import { AppSidebar } from "@/registry/sauce/blocks/sidebar-09/components/app-sidebar"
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
    <HudSidebarProvider
      style={
        {
          "--sidebar-width": "350px",
        } as React.CSSProperties
      }
    >
      <AppSidebar />
      <HudSidebarInset>
        <header className="bg-background sticky top-0 flex shrink-0 items-center gap-2 border-b p-4">
          <HudSidebarTrigger className="-ml-1" />
          <HudSeparator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />
          <HudBreadcrumb>
            <HudBreadcrumbList>
              <HudBreadcrumbItem className="hidden md:block">
                <HudBreadcrumbLink href="#">All Inboxes</HudBreadcrumbLink>
              </HudBreadcrumbItem>
              <HudBreadcrumbSeparator className="hidden md:block" />
              <HudBreadcrumbItem>
                <HudBreadcrumbPage>Inbox</HudBreadcrumbPage>
              </HudBreadcrumbItem>
            </HudBreadcrumbList>
          </HudBreadcrumb>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          {Array.from({ length: 24 }).map((_, index) => (
            <div
              key={index}
              className="bg-muted/50 aspect-video h-12 w-full rounded-lg"
            />
          ))}
        </div>
      </HudSidebarInset>
    </HudSidebarProvider>
  )
}
