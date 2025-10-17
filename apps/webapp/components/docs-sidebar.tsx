"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { PAGES_NEW } from "@/lib/docs"
import { showMcpDocs } from "@/lib/flags"
import type { source } from "@/lib/source"
import {
  HudSidebar,
  HudSidebarContent,
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarGroupLabel,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
} from "@/registry/sauce/ui/hud-sidebar-two"

const TOP_LEVEL_SECTIONS = [
  { name: "Get Started", href: "/docs" },
  {
    name: "Components",
    href: "/docs/components",
  },
  {
    name: "Registry",
    href: "/docs/registry",
  },
  {
    name: "MCP Server",
    href: "/docs/mcp",
  },
  {
    name: "Forms",
    href: "/docs/forms",
  },
  {
    name: "Changelog",
    href: "/docs/changelog",
  },
]
const EXCLUDED_SECTIONS = ["installation", "dark-mode"]
const EXCLUDED_PAGES = ["/docs", "/docs/changelog"]

export function DocsSidebar({
  tree,
  ...props
}: React.ComponentProps<typeof HudSidebar> & { tree: typeof source.pageTree }) {
  const pathname = usePathname()

  return (
    <HudSidebar
      className="sticky top-[calc(var(--header-height)+1px)] z-30 hidden h-[calc(100svh-var(--footer-height)+2rem)] bg-transparent lg:flex"
      collapsible="none"
      {...props}
    >
      <HudSidebarContent className="no-scrollbar overflow-x-hidden px-2 pb-12">
        <div className="h-(--top-spacing) shrink-0" />
        <HudSidebarGroup>
          <HudSidebarGroupLabel className="text-muted-foreground font-mono uppercase tracking-[-0.03em]">
            Sections
          </HudSidebarGroupLabel>
          <HudSidebarGroupContent>
            <HudSidebarMenu>
              {TOP_LEVEL_SECTIONS.map(({ name, href }) => {
                if (!showMcpDocs && href.includes("/mcp")) {
                  return null
                }
                return (
                  <HudSidebarMenuItem key={name}>
                    <HudSidebarMenuButton
                      asChild
                      isActive={
                        href === "/docs"
                          ? pathname === href
                          : pathname.startsWith(href)
                      }
                      className="data-[active=true]:bg-accent data-[active=true]:border-accent 3xl:fixed:w-full 3xl:fixed:max-w-48 relative h-[30px] w-fit overflow-visible border border-transparent text-[0.8rem] font-mono text-foreground-secondary tracking-[-0.03em] after:absolute after:inset-x-0 after:-inset-y-1 after:z-0 after:"
                    >
                      <Link href={href}>
                        <span className="absolute inset-0 flex w-(--sidebar-width) bg-transparent" />
                        {name}
                      </Link>
                    </HudSidebarMenuButton>
                  </HudSidebarMenuItem>
                )
              })}
            </HudSidebarMenu>
          </HudSidebarGroupContent>
        </HudSidebarGroup>
        {tree.children.map((item) => {
          if (EXCLUDED_SECTIONS.includes(item.$id ?? "")) {
            return null
          }

          return (
            <HudSidebarGroup key={item.$id}>
              <HudSidebarGroupLabel className="text-muted-foreground font-medium font-mono uppercase tracking-[-0.03em]">
                {item.name}
              </HudSidebarGroupLabel>
              <HudSidebarGroupContent>
                {item.type === "folder" && (
                  <HudSidebarMenu className="gap-0.5">
                    {item.children.map((item) => {
                      if (
                        !showMcpDocs &&
                        item.type === "page" &&
                        item.url?.includes("/mcp")
                      ) {
                        return null
                      }

                      return (
                        item.type === "page" &&
                        !EXCLUDED_PAGES.includes(item.url) && (
                          <HudSidebarMenuItem key={item.url}>
                            <HudSidebarMenuButton
                              asChild
                              isActive={item.url === pathname}
                              className="data-[active=true]:bg-accent data-[active=true]:border-accent 3xl:fixed:w-full 3xl:fixed:max-w-48 relative h-[30px] w-fit overflow-visible border border-transparent text-[0.8rem] font-mono uppercase tracking-[-0.03em] after:absolute after:inset-x-0 after:-inset-y-1 after:z-0 after:"
                            >
                              <Link href={item.url}>
                                <span className="absolute inset-0 flex w-(--sidebar-width) bg-transparent" />
                                {item.name}
                                {PAGES_NEW.includes(item.url) && (
                                  <span
                                    className="flex size-2  bg-blue-500"
                                    title="New"
                                  />
                                )}
                              </Link>
                            </HudSidebarMenuButton>
                          </HudSidebarMenuItem>
                        )
                      )
                    })}
                  </HudSidebarMenu>
                )}
              </HudSidebarGroupContent>
            </HudSidebarGroup>
          )
        })}
      </HudSidebarContent>
    </HudSidebar>
  )
}