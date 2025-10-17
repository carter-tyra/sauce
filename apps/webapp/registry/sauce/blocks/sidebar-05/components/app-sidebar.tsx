import * as React from "react"
import { GalleryVerticalEnd, Minus, Plus } from "lucide-react"

import { SearchForm } from "@/registry/sauce/blocks/sidebar-05/components/search-form"
import {
  HudCollapsible,
  HudCollapsibleContent,
  HudCollapsibleTrigger,
} from "@/registry/sauce/ui/hud-collapsible"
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

export function AppSidebar({ ...props }: React.ComponentProps<typeof HudSidebar>) {
  return (
    <HudSidebar {...props}>
      <HudSidebarHeader>
        <HudSidebarMenu>
          <HudSidebarMenuItem>
            <HudSidebarMenuButton size="lg" asChild>
              <a href="#">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center ">
                  <GalleryVerticalEnd className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-medium">Documentation</span>
                  <span className="">v1.0.0</span>
                </div>
              </a>
            </HudSidebarMenuButton>
          </HudSidebarMenuItem>
        </HudSidebarMenu>
        <SearchForm />
      </HudSidebarHeader>
      <HudSidebarContent>
        <HudSidebarGroup>
          <HudSidebarMenu>
            {data.navMain.map((item, index) => (
              <HudCollapsible
                key={item.title}
                defaultOpen={index === 1}
                className="group/collapsible"
              >
                <HudSidebarMenuItem>
                  <HudCollapsibleTrigger asChild>
                    <HudSidebarMenuButton>
                      {item.title}{" "}
                      <Plus className="ml-auto group-data-[state=open]/collapsible:hidden" />
                      <Minus className="ml-auto group-data-[state=closed]/collapsible:hidden" />
                    </HudSidebarMenuButton>
                  </HudCollapsibleTrigger>
                  {item.items?.length ? (
                    <HudCollapsibleContent>
                      <HudSidebarMenuSub>
                        {item.items.map((item) => (
                          <HudSidebarMenuSubItem key={item.title}>
                            <HudSidebarMenuSubButton
                              asChild
                              isActive={item.isActive}
                            >
                              <a href={item.url}>{item.title}</a>
                            </HudSidebarMenuSubButton>
                          </HudSidebarMenuSubItem>
                        ))}
                      </HudSidebarMenuSub>
                    </HudCollapsibleContent>
                  ) : null}
                </HudSidebarMenuItem>
              </HudCollapsible>
            ))}
          </HudSidebarMenu>
        </HudSidebarGroup>
      </HudSidebarContent>
      <HudSidebarRail />
    </HudSidebar>
  )
}
