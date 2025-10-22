import * as React from "react"
import { GalleryVerticalEnd } from "lucide-react"

import {
  HudSidebar,
  HudSidebarContent,
  HudSidebarGroup,
  HudSidebarHeader,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  HudSidebarMenuSub,
  HudSidebarMenuSubButton,
  HudSidebarMenuSubItem,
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
    <HudSidebar variant="floating" {...props}>
      <HudSidebarHeader>
        <HudSidebarMenu>
          <HudSidebarMenuItem>
            <HudSidebarMenuButton
              size="lg"
              asChild
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              <a
                href="#"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                <div className="bg-sidebar-primary text-foreground-secondary flex aspect-square size-8 items-center justify-center text-xs tracking-[-0.03em]">
                  <GalleryVerticalEnd className="text-foreground-secondary size-4 text-xs tracking-[-0.03em]" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                    Documentation
                  </span>
                  <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                    v1.0.0
                  </span>
                </div>
              </a>
            </HudSidebarMenuButton>
          </HudSidebarMenuItem>
        </HudSidebarMenu>
      </HudSidebarHeader>
      <HudSidebarContent>
        <HudSidebarGroup>
          <HudSidebarMenu className="gap-2">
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
        </HudSidebarGroup>
      </HudSidebarContent>
    </HudSidebar>
  )
}
