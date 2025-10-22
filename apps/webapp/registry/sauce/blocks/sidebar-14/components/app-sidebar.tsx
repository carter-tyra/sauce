import * as React from "react"

import {
  HudSidebar,
  HudSidebarContent,
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarGroupLabel,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  HudSidebarMenuSub,
  HudSidebarMenuSubButton,
  HudSidebarMenuSubItem,
  HudSidebarRail,
} from "@/registry/sauce/ui/hud-sidebar-two"

// This is sample data.
const data = {
  navMain: [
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
    {
      title: "Community",
      url: "#",
      items: [
        {
          title: "Contribution Guide",
          url: "#",
        },
      ],
    },
  ],
}

export function AppSidebar({
  ...props
}: React.ComponentProps<typeof HudSidebar>) {
  return (
    <HudSidebar {...props}>
      <HudSidebarContent>
        <HudSidebarGroup>
          <HudSidebarGroupLabel className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            Table of Contents
          </HudSidebarGroupLabel>
          <HudSidebarGroupContent>
            <HudSidebarMenu>
              {data.navMain.map((item) => (
                <HudSidebarMenuItem
                  key={item.title}
                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                >
                  <HudSidebarMenuButton
                    asChild
                    className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                  >
                    <a
                      href={item.url}
                      className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                    >
                      {item.title}
                    </a>
                  </HudSidebarMenuButton>
                  {item.items?.length ? (
                    <HudSidebarMenuSub className="ml-0 border-l-0 px-1.5">
                      {item.items.map((item) => (
                        <HudSidebarMenuSubItem
                          key={item.title}
                          className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                        >
                          <HudSidebarMenuSubButton
                            asChild
                            isActive={item.isActive}
                            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                          >
                            <a
                              href={item.url}
                              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                            >
                              {item.title}
                            </a>
                          </HudSidebarMenuSubButton>
                        </HudSidebarMenuSubItem>
                      ))}
                    </HudSidebarMenuSub>
                  ) : null}
                </HudSidebarMenuItem>
              ))}
            </HudSidebarMenu>
          </HudSidebarGroupContent>
        </HudSidebarGroup>
      </HudSidebarContent>
      <HudSidebarRail />
    </HudSidebar>
  )
}
