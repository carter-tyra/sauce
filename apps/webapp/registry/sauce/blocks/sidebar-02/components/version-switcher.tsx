"use client"

import * as React from "react"
import { Check, ChevronsUpDown, GalleryVerticalEnd } from "lucide-react"

import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"
import {
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
} from "@/registry/sauce/ui/hud-sidebar-two"

export function VersionSwitcher({
  versions,
  defaultVersion,
}: {
  versions: string[]
  defaultVersion: string
}) {
  const [selectedVersion, setSelectedVersion] = React.useState(defaultVersion)

  return (
    <HudSidebarMenu>
      <HudSidebarMenuItem>
        <HudDropdownMenu>
          <HudDropdownMenuTrigger asChild>
            <HudSidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center">
                <GalleryVerticalEnd className="text-foreground-secondary size-4 text-xs tracking-[-0.03em]" />
              </div>
              <div className="flex flex-col gap-0.5 leading-none">
                <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  Documentation
                </span>
                <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  v{selectedVersion}
                </span>
              </div>
              <ChevronsUpDown className="text-foreground-secondary ml-auto text-xs tracking-[-0.03em]" />
            </HudSidebarMenuButton>
          </HudDropdownMenuTrigger>
          <HudDropdownMenuContent
            className="text-foreground-secondary w-(--radix-dropdown-menu-trigger-width) font-mono text-xs tracking-[-0.03em]"
            align="start"
          >
            {versions.map((version) => (
              <HudDropdownMenuItem
                key={version}
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                onSelect={() => setSelectedVersion(version)}
              >
                v{version}{" "}
                {version === selectedVersion && (
                  <Check className="text-foreground-secondary ml-auto text-xs tracking-[-0.03em]" />
                )}
              </HudDropdownMenuItem>
            ))}
          </HudDropdownMenuContent>
        </HudDropdownMenu>
      </HudSidebarMenuItem>
    </HudSidebarMenu>
  )
}
