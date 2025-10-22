import { AppSidebar } from "@/registry/sauce/blocks/sidebar-11/components/app-sidebar"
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
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <HudSidebarTrigger className="text-foreground-secondary -ml-1 font-mono text-xs tracking-[-0.03em]" />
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
                  components
                </HudBreadcrumbLink>
              </HudBreadcrumbItem>
              <HudBreadcrumbSeparator className="text-foreground-secondary hidden md:block" />
              <HudBreadcrumbItem className="hidden md:block">
                <HudBreadcrumbLink
                  href="#"
                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                >
                  ui
                </HudBreadcrumbLink>
              </HudBreadcrumbItem>
              <HudBreadcrumbSeparator className="text-foreground-secondary hidden md:block" />
              <HudBreadcrumbItem>
                <HudBreadcrumbPage className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  button.tsx
                </HudBreadcrumbPage>
              </HudBreadcrumbItem>
            </HudBreadcrumbList>
          </HudBreadcrumb>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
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
