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
  HudSidebarRail,
} from "@/registry/sauce/ui/hud-sidebar-two"
import { HudSeparator } from "@/registry/sauce/ui/hud-separator"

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
      className="sticky top-[calc(var(--header-height)+1px)] z-30 hidden h-[calc(100svh-var(--footer-height)+2rem)] bg-transparent lg:flex border-r border-border/50 before:absolute before:inset-0 before:opacity-[0.02] before:pointer-events-none before:bg-[repeating-linear-gradient(0deg,transparent,transparent_1px,currentColor_1px,currentColor_2px)]"
      collapsible="none"
      {...props}
    >
      <HudSidebarContent className="no-scrollbar overflow-x-hidden px-2 pb-12 relative">
        <div className="h-(--top-spacing) shrink-0" />
        
        {/* Top technical detail */}
        <div className="flex items-center justify-between px-2 mb-3 text-[0.65rem] font-mono text-foreground-secondary/40 tracking-tighter">
          <span>NAV.SYSTEM</span>
          <span className="flex items-center gap-1">
            <span className="inline-block size-1 rounded-full bg-foreground-secondary/40 animate-pulse" />
            ACTIVE
          </span>
        </div>
        
        <HudSidebarGroup>
          <HudSidebarGroupLabel className="text-foreground-secondary font-mono uppercase tracking-[-0.03em] text-[0.65rem] relative pl-3 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-px before:bg-foreground-secondary/30">
            SECTIONS
          </HudSidebarGroupLabel>
          <HudSidebarGroupContent>
            <HudSidebarMenu className="gap-0.5">
              {TOP_LEVEL_SECTIONS.map(({ name, href }) => {
                if (!showMcpDocs && href.includes("/mcp")) {
                  return null
                }
                const isActive = href === "/docs" ? pathname === href : pathname.startsWith(href)
                return (
                  <HudSidebarMenuItem key={name}>
                    <HudSidebarMenuButton
                      asChild
                      isActive={isActive}
                      className="data-[active=true]:bg-foreground/5 data-[active=true]:border-foreground-secondary/30 relative h-[28px] w-full border border-transparent text-[0.7rem] font-mono text-foreground-secondary hover:border-foreground-secondary/20 hover:bg-foreground/5 transition-all group"
                    >
                      <Link href={href}>
                        {isActive && (
                          <span className="absolute left-0 top-0 bottom-0 w-[2px] bg-foreground-secondary" />
                        )}
                        <span className="flex items-center gap-2 w-full">
                          <span className="inline-block size-1 rounded-full border border-foreground-secondary/40 group-hover:bg-foreground-secondary/40" />
                          {name}
                        </span>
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
              <div className="relative my-2">
                <HudSeparator size="sm" style="dotted" />
                <div className="absolute left-2 top-1/2 -translate-y-1/2 bg-background px-1">
                  <div className="size-1 rounded-full bg-foreground-secondary" />
                </div>
              </div>
              
              <HudSidebarGroupLabel className="text-foreground-secondary font-mono tracking-[-0.03em] text-[0.65rem] uppercase relative pl-3 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-px before:bg-foreground-secondary/30">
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
                      
                      if (item.type !== "page") return null
                      
                      const isActive = item.url === pathname

                      return (
                        !EXCLUDED_PAGES.includes(item.url) && (
                          <HudSidebarMenuItem key={item.url}>
                            <HudSidebarMenuButton
                              asChild
                              isActive={isActive}
                              className="data-[active=true]:bg-foreground/5 data-[active=true]:border-foreground-secondary/30 relative h-[26px] w-full border border-transparent text-foreground-secondary font-mono tracking-[-0.03em] text-[0.68rem] hover:border-foreground-secondary/20 hover:bg-foreground/5 transition-all group"
                            >
                              <Link href={item.url}>
                                {isActive && (
                                  <span className="absolute left-0 top-0 bottom-0 w-[2px] bg-foreground-secondary" />
                                )}
                                <span className="flex items-center gap-2 w-full justify-between">
                                  <span className="flex items-center gap-2">
                                    <span className="inline-block size-[3px] rounded-full border border-foreground-secondary/30 group-hover:bg-foreground-secondary/30" />
                                    {item.name}
                                  </span>
                                  {PAGES_NEW.includes(item.url) && (
                                    <span className="size-1.5 rounded-full bg-blue-500 animate-pulse" title="New" />
                                  )}
                                </span>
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
        
        {/* Bottom technical detail */}
        <div className="mt-4 pt-3 border-t border-border/30">
          <div className="flex items-center justify-between px-2 text-[0.6rem] font-mono text-foreground-secondary/30 tracking-tighter">
            <span className="flex items-center gap-1.5">
              <span className="flex gap-0.5">
                <span className="inline-block w-2 h-[2px] bg-foreground-secondary/20" />
                <span className="inline-block w-1 h-[2px] bg-foreground-secondary/20" />
                <span className="inline-block w-2 h-[2px] bg-foreground-secondary/20" />
              </span>
              SYS.OK
            </span>
            <span className="tabular-nums">v4.0.1</span>
          </div>
        </div>
      </HudSidebarContent>
      <HudSidebarRail />
    </HudSidebar>
  )
}