"use client"

import { ChevronRightIcon } from "lucide-react"

import {
  HudCollapsible,
  HudCollapsibleContent,
  HudCollapsibleTrigger,
} from "@/registry/sauce/ui/hud-collapsible"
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
                  <HudCollapsible
                    key={index}
                    className="group/collapsible text-foreground-secondary text-xs"
                    defaultOpen={index === 0}
                  >
                    <HudSidebarMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                      <HudCollapsibleTrigger asChild>
                        <HudSidebarMenuButton className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                          <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                            {item.title}
                          </span>
                          <ChevronRightIcon className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                        </HudSidebarMenuButton>
                      </HudCollapsibleTrigger>
                      <HudCollapsibleContent>
                        <HudSidebarMenuSub>
                          {item.items.map((subItem, subIndex) => (
                            <HudSidebarMenuSubItem
                              key={subIndex}
                              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                            >
                              <HudSidebarMenuSubButton
                                asChild
                                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                              >
                                <a
                                  href={subItem.url}
                                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                                >
                                  <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                                    {subItem.title}
                                  </span>
                                </a>
                              </HudSidebarMenuSubButton>
                            </HudSidebarMenuSubItem>
                          ))}
                        </HudSidebarMenuSub>
                      </HudCollapsibleContent>
                    </HudSidebarMenuItem>
                  </HudCollapsible>
                ))}
              </HudSidebarMenu>
            </HudSidebarGroupContent>
          </HudSidebarGroup>
        </HudSidebarContent>
      </HudSidebar>
    </HudSidebarProvider>
  )
}
