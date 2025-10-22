"use client"

import * as React from "react"
import {
  Bell,
  Check,
  Globe,
  Home,
  Keyboard,
  Link,
  Lock,
  Menu,
  MessageCircle,
  Paintbrush,
  Settings,
  Video,
} from "lucide-react"

import {
  HudBreadcrumb,
  HudBreadcrumbItem,
  HudBreadcrumbLink,
  HudBreadcrumbList,
  HudBreadcrumbPage,
  HudBreadcrumbSeparator,
} from "@/registry/sauce/ui/hud-breadcrumb"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDialog,
  HudDialogContent,
  HudDialogDescription,
  HudDialogTitle,
  HudDialogTrigger,
} from "@/registry/sauce/ui/hud-dialog"
import {
  HudSidebar,
  HudSidebarContent,
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  HudSidebarProvider,
} from "@/registry/sauce/ui/hud-sidebar-two"

const data = {
  nav: [
    { name: "Notifications", icon: Bell },
    { name: "Navigation", icon: Menu },
    { name: "Home", icon: Home },
    { name: "Appearance", icon: Paintbrush },
    { name: "Messages & media", icon: MessageCircle },
    { name: "Language & region", icon: Globe },
    { name: "Accessibility", icon: Keyboard },
    { name: "Mark as read", icon: Check },
    { name: "Audio & video", icon: Video },
    { name: "Connected accounts", icon: Link },
    { name: "Privacy & visibility", icon: Lock },
    { name: "Advanced", icon: Settings },
  ],
}

export function SettingsDialog() {
  const [open, setOpen] = React.useState(true)

  return (
    <HudDialog open={open} onOpenChange={setOpen}>
      <HudDialogTrigger asChild>
        <HudButton
          size="sm"
          className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
        >
          Open HudDialog
        </HudButton>
      </HudDialogTrigger>
      <HudDialogContent className="overflow-hidden p-0 md:max-h-[500px] md:max-w-[700px] lg:max-w-[800px]">
        <HudDialogTitle className="sr-only">Settings</HudDialogTitle>
        <HudDialogDescription className="sr-only">
          Customize your settings here.
        </HudDialogDescription>
        <HudSidebarProvider className="items-start">
          <HudSidebar collapsible="none" className="hidden md:flex">
            <HudSidebarContent>
              <HudSidebarGroup>
                <HudSidebarGroupContent>
                  <HudSidebarMenu>
                    {data.nav.map((item) => (
                      <HudSidebarMenuItem
                        key={item.name}
                        className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                      >
                        <HudSidebarMenuButton
                          asChild
                          isActive={item.name === "Messages & media"}
                          className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                        >
                          <a href="#">
                            <item.icon className="text-foreground-secondary text-xs" />
                            <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                              {item.name}
                            </span>
                          </a>
                        </HudSidebarMenuButton>
                      </HudSidebarMenuItem>
                    ))}
                  </HudSidebarMenu>
                </HudSidebarGroupContent>
              </HudSidebarGroup>
            </HudSidebarContent>
          </HudSidebar>
          <main className="flex h-[480px] flex-1 flex-col overflow-hidden">
            <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/hud-sidebar-two-wrapper:h-12">
              <div className="flex items-center gap-2 px-4">
                <HudBreadcrumb>
                  <HudBreadcrumbList>
                    <HudBreadcrumbItem className="hidden md:block">
                      <HudBreadcrumbLink
                        href="#"
                        className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                      >
                        Settings
                      </HudBreadcrumbLink>
                    </HudBreadcrumbItem>
                    <HudBreadcrumbSeparator className="hidden md:block" />
                    <HudBreadcrumbItem>
                      <HudBreadcrumbPage className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                        Messages & media
                      </HudBreadcrumbPage>
                    </HudBreadcrumbItem>
                  </HudBreadcrumbList>
                </HudBreadcrumb>
              </div>
            </header>
            <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4 pt-0">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-muted/50 aspect-video max-w-3xl rounded-none"
                />
              ))}
            </div>
          </main>
        </HudSidebarProvider>
      </HudDialogContent>
    </HudDialog>
  )
}
