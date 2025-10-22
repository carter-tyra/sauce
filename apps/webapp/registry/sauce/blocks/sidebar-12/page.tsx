import { AppSidebar } from "@/registry/sauce/blocks/sidebar-12/components/app-sidebar"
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
        <header className="bg-background sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <HudSidebarTrigger className="text-foreground-secondary -ml-1 font-mono text-xs tracking-[-0.03em]" />
          <HudSeparator
            orientation="vertical"
            className="text-foreground-secondary mr-2 data-[orientation=vertical]:h-4"
          />
          <HudBreadcrumb>
            <HudBreadcrumbList>
              <HudBreadcrumbItem>
                <HudBreadcrumbPage className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  October 2024
                </HudBreadcrumbPage>
              </HudBreadcrumbItem>
            </HudBreadcrumbList>
          </HudBreadcrumb>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="grid auto-rows-min gap-4 md:grid-cols-5">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="bg-muted/50 aspect-square rounded-none" />
            ))}
          </div>
        </div>
      </HudSidebarInset>
    </HudSidebarProvider>
  )
}
