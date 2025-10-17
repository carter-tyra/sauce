"use client"

import {
  FrameIcon,
  LifeBuoyIcon,
  MapIcon,
  MoreHorizontalIcon,
  PieChartIcon,
  SendIcon,
} from "lucide-react"

import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"
import {
  HudSidebar,
  HudSidebarContent,
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarGroupLabel,
  HudSidebarMenu,
  HudSidebarMenuAction,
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
  return (
    <HudSidebarProvider>
      <HudSidebar>
        <HudSidebarContent>
          <HudSidebarGroup>
            <HudSidebarGroupLabel>Projects</HudSidebarGroupLabel>
            <HudSidebarGroupContent>
              <HudSidebarMenu>
                {projects.map((project) => (
                  <HudSidebarMenuItem key={project.name}>
                    <HudSidebarMenuButton
                      asChild
                      className="group-has-[[data-state=open]]/menu-item:bg-sidebar-accent"
                    >
                      <a href={project.url}>
                        <project.icon />
                        <span>{project.name}</span>
                      </a>
                    </HudSidebarMenuButton>
                    <HudDropdownMenu>
                      <HudDropdownMenuTrigger asChild>
                        <HudSidebarMenuAction>
                          <MoreHorizontalIcon />
                          <span className="sr-only">More</span>
                        </HudSidebarMenuAction>
                      </HudDropdownMenuTrigger>
                      <HudDropdownMenuContent side="right" align="start">
                        <HudDropdownMenuItem>
                          <span>Edit Project</span>
                        </HudDropdownMenuItem>
                        <HudDropdownMenuItem>
                          <span>Delete Project</span>
                        </HudDropdownMenuItem>
                      </HudDropdownMenuContent>
                    </HudDropdownMenu>
                  </HudSidebarMenuItem>
                ))}
              </HudSidebarMenu>
            </HudSidebarGroupContent>
          </HudSidebarGroup>
        </HudSidebarContent>
      </HudSidebar>
    </HudSidebarProvider>
  )
}
