"use client"

import {
  HudSidebar,
  HudSidebarContent,
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  HudSidebarMenuSub,
  HudSidebarMenuSubButton,
  HudSidebarMenuSubItem,
  HudSidebarProvider,
} from "@/registry/sauce/ui/hud-sidebar-two"

const items = [
  {
    title: "Getting Started",
    url: "#",
    items: [
      {
        title: "Installation",
        url: "#",
      },
      {
        title: "Project Structure",
        url: "#",
      },
    ],
  },
  {
    title: "Building Your Application",
    url: "#",
    items: [
      {
        title: "Routing",
        url: "#",
      },
      {
        title: "Data Fetching",
        url: "#",
        isActive: true,
      },
      {
        title: "Rendering",
        url: "#",
      },
      {
        title: "Caching",
        url: "#",
      },
      {
        title: "Styling",
        url: "#",
      },
      {
        title: "Optimizing",
        url: "#",
      },
      {
        title: "Configuring",
        url: "#",
      },
      {
        title: "Testing",
        url: "#",
      },
      {
        title: "Authentication",
        url: "#",
      },
      {
        title: "Deploying",
        url: "#",
      },
      {
        title: "Upgrading",
        url: "#",
      },
      {
        title: "Examples",
        url: "#",
      },
    ],
  },
  {
    title: "API Reference",
    url: "#",
    items: [
      {
        title: "Components",
        url: "#",
      },
      {
        title: "File Conventions",
        url: "#",
      },
      {
        title: "Functions",
        url: "#",
      },
      {
        title: "next.config.js Options",
        url: "#",
      },
      {
        title: "CLI",
        url: "#",
      },
      {
        title: "Edge Runtime",
        url: "#",
      },
    ],
  },
  {
    title: "Architecture",
    url: "#",
    items: [
      {
        title: "Accessibility",
        url: "#",
      },
      {
        title: "Fast Refresh",
        url: "#",
      },
      {
        title: "Next.js Compiler",
        url: "#",
      },
      {
        title: "Supported Browsers",
        url: "#",
      },
      {
        title: "Turbopack",
        url: "#",
      },
    ],
  },
]

export default function AppSidebar() {
  return (
    <HudSidebarProvider>
      <HudSidebar>
        <HudSidebarContent>
          <HudSidebarGroup>
            <HudSidebarGroupContent>
              <HudSidebarMenu>
                {items.map((item, index) => (
                  <HudSidebarMenuItem
                    key={index}
                    className="font-mono text-xs tracking-[-0.03em]"
                  >
                    <HudSidebarMenuButton asChild>
                      <a href={item.url}>
                        <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                          {item.title}
                        </span>
                      </a>
                    </HudSidebarMenuButton>
                    <HudSidebarMenuSub>
                      {item.items.map((subItem, subIndex) => (
                        <HudSidebarMenuSubItem
                          key={subIndex}
                          className="font-mono text-xs tracking-[-0.03em]"
                        >
                          <HudSidebarMenuSubButton asChild>
                            <a href={subItem.url}>
                              <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                                {subItem.title}
                              </span>
                            </a>
                          </HudSidebarMenuSubButton>
                        </HudSidebarMenuSubItem>
                      ))}
                    </HudSidebarMenuSub>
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
