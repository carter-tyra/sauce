import { AppSidebar } from "@/registry/sauce/blocks/sidebar-16/components/app-sidebar"
import { SiteHeader } from "@/registry/sauce/blocks/sidebar-16/components/site-header"
import {
  HudSidebarInset,
  HudSidebarProvider,
} from "@/registry/sauce/ui/hud-sidebar-two"

export const iframeHeight = "800px"

export const description = "A sidebar with a header and a search form."

export default function Page() {
  return (
    <div className="[--header-height:calc(--spacing(14))]">
      <HudSidebarProvider className="flex flex-col">
        <SiteHeader />
        <div className="flex flex-1">
          <AppSidebar />
          <HudSidebarInset>
            <div className="flex flex-1 flex-col gap-4 p-4">
              <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                <div className="bg-muted/50 aspect-video rounded-none" />
                <div className="bg-muted/50 aspect-video rounded-none" />
                <div className="bg-muted/50 aspect-video rounded-none" />
              </div>
              <div className="bg-muted/50 min-h-[100vh] flex-1 rounded-none md:min-h-min" />
            </div>
          </HudSidebarInset>
        </div>
      </HudSidebarProvider>
    </div>
  )
}
