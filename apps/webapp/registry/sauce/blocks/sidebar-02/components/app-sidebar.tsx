import * as React from "react"
import { ChevronRight } from "lucide-react"

import { SearchForm } from "@/registry/sauce/blocks/sidebar-02/components/search-form"
import { VersionSwitcher } from "@/registry/sauce/blocks/sidebar-02/components/version-switcher"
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
      <HudSidebarHeader>
        <VersionSwitcher
          versions={data.versions}
          defaultVersion={data.versions[0]}
        />
        <SearchForm />
      </HudSidebarHeader>
      <HudSidebarContent className="gap-0">
        {/* We create a collapsible HudSidebarGroup for each parent. */}
        {data.navMain.map((item) => (
          <HudCollapsible
            key={item.title}
            title={item.title}
            defaultOpen
            className="group/collapsible"
          >
            <HudSidebarGroup>
              <HudSidebarGroupLabel
                asChild
                className="group/label text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-sm"
              >
                <HudCollapsibleTrigger className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  {item.title}{" "}
                  <ChevronRight className="text-foreground-secondary ml-auto text-xs tracking-[-0.03em] transition-transform group-data-[state=open]/collapsible:rotate-90" />
                </HudCollapsibleTrigger>
              </HudSidebarGroupLabel>
              <HudCollapsibleContent>
                <HudSidebarGroupContent>
                  <HudSidebarMenu>
                    {item.items.map((item) => (
                      <HudSidebarMenuItem
                        key={item.title}
                        className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                      >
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
              </HudCollapsibleContent>
            </HudSidebarGroup>
          </HudCollapsible>
        ))}
      </HudSidebarContent>
      <HudSidebarRail />
    </HudSidebar>
  )
}
