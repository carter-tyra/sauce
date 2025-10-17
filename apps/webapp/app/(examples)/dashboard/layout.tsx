import { cookies } from "next/headers"

import {
  HudSidebarInset,
  HudSidebarProvider,
} from "@/registry/sauce/ui/hud-sidebar-two"
import { AppSidebar } from "@/app/(examples)/dashboard/components/app-sidebar"
import { SiteHeader } from "@/app/(examples)/dashboard/components/site-header"

import "@/app/(examples)/dashboard/theme.css"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = await cookies()
  const defaultOpen = cookieStore.get("sidebar_state")?.value === "true"

  return (
    <HudSidebarProvider
      defaultOpen={defaultOpen}
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <HudSidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">{children}</div>
      </HudSidebarInset>
    </HudSidebarProvider>
  )
}