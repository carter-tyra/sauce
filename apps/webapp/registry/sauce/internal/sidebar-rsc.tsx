import * as React from "react"
import {
  FrameIcon,
  LifeBuoyIcon,
  MapIcon,
  PieChartIcon,
  SendIcon,
} from "lucide-react"

import {
  HudSidebar,
  HudSidebarContent,
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarGroupLabel,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  HudSidebarMenuSkeleton,
  HudSidebarProvider,
} from "@/registry/sauce/ui/hud-sidebar-two"

const projects = [
  {
    name: "Design Engineering",
    url: "#",
    icon: FrameIcon,
    badge: "24",
  },
  {
    name: "Sales & Marketing",
    url: "#",
    icon: PieChartIcon,
    badge: "12",
  },
  {
    name: "Travel",
    url: "#",
    icon: MapIcon,
    badge: "3",
  },
  {
    name: "Support",
    url: "#",
    icon: LifeBuoyIcon,
    badge: "21",
  },
  {
    name: "Feedback",
    url: "#",
    icon: SendIcon,
    badge: "8",
  },
]

// Dummy fetch function
async function fetchProjects() {
  await new Promise((resolve) => setTimeout(resolve, 3000))
  return projects
}

export default function AppSidebar() {
  return (
    <HudSidebarProvider>
      <HudSidebar>
        <HudSidebarContent>
          <HudSidebarGroup>
            <HudSidebarGroupLabel>Projects</HudSidebarGroupLabel>
            <HudSidebarGroupContent>
              <React.Suspense fallback={<NavProjectsSkeleton />}>
                <NavProjects />
              </React.Suspense>
            </HudSidebarGroupContent>
          </HudSidebarGroup>
        </HudSidebarContent>
      </HudSidebar>
    </HudSidebarProvider>
  )
}

function NavProjectsSkeleton() {
  return (
    <HudSidebarMenu>
      {Array.from({ length: 5 }).map((_, index) => (
        <HudSidebarMenuItem key={index}>
          <HudSidebarMenuSkeleton showIcon />
        </HudSidebarMenuItem>
      ))}
    </HudSidebarMenu>
  )
}

async function NavProjects() {
  const projects = await fetchProjects()

  return (
    <HudSidebarMenu>
      {projects.map((project) => (
        <HudSidebarMenuItem key={project.name}>
          <HudSidebarMenuButton asChild>
            <a href={project.url}>
              <project.icon />
              <span>{project.name}</span>
            </a>
          </HudSidebarMenuButton>
        </HudSidebarMenuItem>
      ))}
    </HudSidebarMenu>
  )
}
