import { SidebarLeft } from "@/registry/sauce/blocks/sidebar-15/components/sidebar-left"
import { SidebarRight } from "@/registry/sauce/blocks/sidebar-15/components/sidebar-right"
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
      <SidebarLeft />
      <HudSidebarInset>
        <header className="bg-background text-foreground-secondary sticky top-0 flex h-14 shrink-0 items-center gap-2 font-mono text-xs tracking-[-0.03em]">
          <div className="flex flex-1 items-center gap-2 px-3">
            <HudSidebarTrigger />
            <HudSeparator
              orientation="vertical"
              className="text-foreground-secondary mr-2 text-xs tracking-[-0.03em] data-[orientation=vertical]:h-4"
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
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="bg-muted/50 text-foreground-secondary mx-auto h-24 w-full max-w-3xl rounded-none font-mono text-xs tracking-[-0.03em]" />
          <div className="bg-muted/50 text-foreground-secondary mx-auto h-[100vh] w-full max-w-3xl rounded-none font-mono text-xs tracking-[-0.03em]" />
        </div>
      </HudSidebarInset>
      <SidebarRight />
    </HudSidebarProvider>
  )
}
