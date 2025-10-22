import * as React from "react"

import { SearchForm } from "@/registry/sauce/blocks/sidebar-01/components/search-form"
import { VersionSwitcher } from "@/registry/sauce/blocks/sidebar-01/components/version-switcher"
import {
  HudSidebar,
  HudSidebarContent,
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarGroupLabel,
  HudSidebarHeader,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  HudSidebarRail,
} from "@/registry/sauce/ui/hud-sidebar-two"

// This is sample data.
const data = {
  versions: ["1.0.1", "1.1.0-alpha", "2.0.0-beta1"],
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
  ],
}

export function AppSidebar({
  ...props
}: React.ComponentProps<typeof HudSidebar>) {
  return (
    <HudSidebar {...props}>
      <HudSidebarHeader>
        <VersionSwitcher
          versions={data.versions}
          defaultVersion={data.versions[0]}
        />
        <SearchForm />
      </HudSidebarHeader>
      <HudSidebarContent>
        {/* We create a HudSidebarGroup for each parent. */}
        {data.navMain.map((item) => (
          <HudSidebarGroup key={item.title}>
            <HudSidebarGroupLabel className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
              {item.title}
            </HudSidebarGroupLabel>
            <HudSidebarGroupContent>
              <HudSidebarMenu>
                {item.items.map((item) => (
                  <HudSidebarMenuItem key={item.title}>
                    <HudSidebarMenuButton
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
                    </HudSidebarMenuButton>
                  </HudSidebarMenuItem>
                ))}
              </HudSidebarMenu>
            </HudSidebarGroupContent>
          </HudSidebarGroup>
        ))}
      </HudSidebarContent>
      <HudSidebarRail />
    </HudSidebar>
  )
}
