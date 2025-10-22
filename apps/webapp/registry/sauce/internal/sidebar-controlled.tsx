"use client"

import * as React from "react"
import {
  FrameIcon,
  LifeBuoyIcon,
  MapIcon,
  PanelLeftCloseIcon,
  PanelLeftOpenIcon,
  PieChartIcon,
  SendIcon,
} from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudSidebar,
  HudSidebarContent,
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarGroupLabel,
  HudSidebarInset,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  HudSidebarProvider,
} from "@/registry/sauce/ui/hud-sidebar-two"

const projects = [
  {
    name: "Design Engineering",
    url: "#",
    icon: FrameIcon,
  },
  {
    name: "Sales & Marketing",
    url: "#",
    icon: PieChartIcon,
  },
  {
    name: "Travel",
    url: "#",
    icon: MapIcon,
  },
  {
    name: "Support",
    url: "#",
    icon: LifeBuoyIcon,
  },
  {
    name: "Feedback",
    url: "#",
    icon: SendIcon,
  },
]

export default function AppSidebar() {
  const [open, setOpen] = React.useState(true)

  return (
    <HudSidebarProvider open={open} onOpenChange={setOpen}>
      <HudSidebar>
        <HudSidebarContent>
          <HudSidebarGroup>
            <HudSidebarGroupLabel className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
              Projects
            </HudSidebarGroupLabel>
            <HudSidebarGroupContent>
              <HudSidebarMenu>
                {projects.map((project) => (
                  <HudSidebarMenuItem
                    key={project.name}
                    className="font-mono text-xs tracking-[-0.03em]"
                  >
                    <HudSidebarMenuButton asChild>
                      <a href={project.url}>
                        <project.icon className="text-foreground-secondary h-4 w-4" />
                        <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                          {project.name}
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
      <HudSidebarInset>
        <header className="flex h-12 items-center justify-between px-4">
          <HudButton
            onClick={() => setOpen((open) => !open)}
            size="sm"
            variant="ghost"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            {open ? (
              <PanelLeftCloseIcon className="text-foreground-secondary h-4 w-4" />
            ) : (
              <PanelLeftOpenIcon className="text-foreground-secondary h-4 w-4" />
            )}
            <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
              {open ? "Close" : "Open"} Sidebar
            </span>
          </HudButton>
        </header>
      </HudSidebarInset>
    </HudSidebarProvider>
  )
}
