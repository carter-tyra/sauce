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

export function AppSidebar({
  ...props
}: React.ComponentProps<typeof HudSidebar>) {
  return (
    <HudSidebar {...props}>
      <HudSidebarContent>
        <HudSidebarGroup>
          <HudSidebarGroupLabel className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            Changes
          </HudSidebarGroupLabel>
          <HudSidebarGroupContent>
            <HudSidebarMenu className="text-foreground-secondary gap-2 font-mono text-xs tracking-[-0.03em]">
              {data.changes.map((item, index) => (
                <HudSidebarMenuItem
                  key={index}
                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                >
                  <HudSidebarMenuButton className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                    <File className="text-foreground-secondary size-4 text-xs tracking-[-0.03em]" />
                    {item.file}
                  </HudSidebarMenuButton>
                  <HudSidebarMenuBadge className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                    {item.state}
                  </HudSidebarMenuBadge>
                </HudSidebarMenuItem>
              ))}
            </HudSidebarMenu>
          </HudSidebarGroupContent>
        </HudSidebarGroup>
        <HudSidebarGroup>
          <HudSidebarGroupLabel className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            Files
          </HudSidebarGroupLabel>
          <HudSidebarGroupContent>
            <HudSidebarMenu className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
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
        className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] hover:bg-transparent data-[active=true]:bg-transparent"
      >
        <File className="text-foreground-secondary size-4 text-xs tracking-[-0.03em]" />
        {name}
      </HudSidebarMenuButton>
    )
  }

  return (
    <HudSidebarMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
      <HudCollapsible
        className="group/collapsible text-foreground-secondary font-mono text-xs tracking-[-0.03em] [&[data-state=open]>button>svg:first-child]:rotate-90"
        defaultOpen={name === "components" || name === "ui"}
      >
        <HudCollapsibleTrigger
          asChild
          className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] hover:bg-transparent"
        >
          <HudSidebarMenuButton className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] hover:bg-transparent">
            <ChevronRight className="text-foreground-secondary size-4 text-xs tracking-[-0.03em] transition-transform" />
            <Folder className="text-foreground-secondary size-4 text-xs tracking-[-0.03em]" />
            {name}
          </HudSidebarMenuButton>
        </HudCollapsibleTrigger>
        <HudCollapsibleContent className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          <HudSidebarMenuSub className="text-foreground-secondary gap-2 font-mono text-xs tracking-[-0.03em]">
            {items.map((subItem, index) => (
              <Tree key={index} item={subItem} />
            ))}
          </HudSidebarMenuSub>
        </HudCollapsibleContent>
      </HudCollapsible>
    </HudSidebarMenuItem>
  )
}
