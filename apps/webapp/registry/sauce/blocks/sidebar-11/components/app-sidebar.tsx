import * as React from "react"
import { ChevronRight, File, Folder } from "lucide-react"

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
  HudSidebarMenu,
  HudSidebarMenuBadge,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  HudSidebarMenuSub,
  HudSidebarRail,
} from "@/registry/sauce/ui/hud-sidebar-two"

// This is sample data.
const data = {
  changes: [
    {
      file: "README.md",
      state: "M",
    },
    {
      file: "api/hello/route.ts",
      state: "U",
    },
    {
      file: "app/layout.tsx",
      state: "M",
    },
  ],
  tree: [
    [
      "app",
      [
        "api",
        ["hello", ["route.ts"]],
        "page.tsx",
        "layout.tsx",
        ["blog", ["page.tsx"]],
      ],
    ],
    [
      "components",
      ["ui", "button.tsx", "card.tsx"],
      "header.tsx",
      "footer.tsx",
    ],
    ["lib", ["util.ts"]],
    ["public", "favicon.ico", "vercel.svg"],
    ".eslintrc.json",
    ".gitignore",
    "next.config.js",
    "tailwind.config.js",
    "package.json",
    "README.md",
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof HudSidebar>) {
  return (
    <HudSidebar {...props}>
      <HudSidebarContent>
        <HudSidebarGroup>
          <HudSidebarGroupLabel>Changes</HudSidebarGroupLabel>
          <HudSidebarGroupContent>
            <HudSidebarMenu>
              {data.changes.map((item, index) => (
                <HudSidebarMenuItem key={index}>
                  <HudSidebarMenuButton>
                    <File />
                    {item.file}
                  </HudSidebarMenuButton>
                  <HudSidebarMenuBadge>{item.state}</HudSidebarMenuBadge>
                </HudSidebarMenuItem>
              ))}
            </HudSidebarMenu>
          </HudSidebarGroupContent>
        </HudSidebarGroup>
        <HudSidebarGroup>
          <HudSidebarGroupLabel>Files</HudSidebarGroupLabel>
          <HudSidebarGroupContent>
            <HudSidebarMenu>
              {data.tree.map((item, index) => (
                <Tree key={index} item={item} />
              ))}
            </HudSidebarMenu>
          </HudSidebarGroupContent>
        </HudSidebarGroup>
      </HudSidebarContent>
      <HudSidebarRail />
    </HudSidebar>
  )
}

function Tree({ item }: { item: string | any[] }) {
  const [name, ...items] = Array.isArray(item) ? item : [item]

  if (!items.length) {
    return (
      <HudSidebarMenuButton
        isActive={name === "button.tsx"}
        className="data-[active=true]:bg-transparent"
      >
        <File />
        {name}
      </HudSidebarMenuButton>
    )
  }

  return (
    <HudSidebarMenuItem>
      <HudCollapsible
        className="group/collapsible [&[data-state=open]>button>svg:first-child]:rotate-90"
        defaultOpen={name === "components" || name === "ui"}
      >
        <HudCollapsibleTrigger asChild>
          <HudSidebarMenuButton>
            <ChevronRight className="transition-transform" />
            <Folder />
            {name}
          </HudSidebarMenuButton>
        </HudCollapsibleTrigger>
        <HudCollapsibleContent>
          <HudSidebarMenuSub>
            {items.map((subItem, index) => (
              <Tree key={index} item={subItem} />
            ))}
          </HudSidebarMenuSub>
        </HudCollapsibleContent>
      </HudCollapsible>
    </HudSidebarMenuItem>
  )
}
