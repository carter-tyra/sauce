"use client"

import * as React from "react"
import { MoreHorizontal } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCommand,
  HudCommandEmpty,
  HudCommandGroup,
  HudCommandInput,
  HudCommandItem,
  HudCommandList,
} from "@/registry/sauce/ui/hud-command"
import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuGroup,
  HudDropdownMenuItem,
  HudDropdownMenuLabel,
  HudDropdownMenuSeparator,
  HudDropdownMenuShortcut,
  HudDropdownMenuSub,
  HudDropdownMenuSubContent,
  HudDropdownMenuSubTrigger,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"

const labels = [
  "feature",
  "bug",
  "enhancement",
  "documentation",
  "design",
  "question",
  "maintenance",
]

export default function ComboboxDropdownMenu() {
  const [label, setLabel] = React.useState("feature")
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex w-full flex-col items-start justify-between rounded-none border px-4 py-3 sm:flex-row sm:items-center">
      <p className="text-foreground-secondary font-mono text-sm leading-none font-medium tracking-[-0.03em]">
        <span className="border-border text-primary/90 mr-2 rounded-none border bg-black/95 px-2 py-1 text-xs">
          {label}
        </span>
        <span className="text-foreground-secondary font-mono text-xs">
          Create a new project
        </span>
      </p>
      <HudDropdownMenu open={open} onOpenChange={setOpen}>
        <HudDropdownMenuTrigger asChild>
          <HudButton variant="ghost" size="sm">
            <MoreHorizontal className="text-foreground-secondary" />
          </HudButton>
        </HudDropdownMenuTrigger>
        <HudDropdownMenuContent align="end" className="w-[200px]">
          <HudDropdownMenuLabel className="text-primary/90 font-mono text-xs uppercase">
            Actions
          </HudDropdownMenuLabel>
          <HudDropdownMenuGroup>
            <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs">
              Assign to...
            </HudDropdownMenuItem>
            <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs">
              Set due date...
            </HudDropdownMenuItem>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuSub>
              <HudDropdownMenuSubTrigger className="text-foreground-secondary font-mono text-xs">
                Apply label
              </HudDropdownMenuSubTrigger>
              <HudDropdownMenuSubContent className="p-0">
                <HudCommand>
                  <HudCommandInput
                    placeholder="Filter label..."
                    autoFocus={true}
                    className="text-foreground-secondary h-9 font-mono text-xs uppercase"
                  />
                  <HudCommandList>
                    <HudCommandEmpty className="text-destructive font-mono text-xs uppercase">
                      No label found.
                    </HudCommandEmpty>
                    <HudCommandGroup>
                      {labels.map((label) => (
                        <HudCommandItem
                          key={label}
                          value={label}
                          onSelect={(value) => {
                            setLabel(value)
                            setOpen(false)
                          }}
                          className="text-foreground-secondary font-mono text-xs"
                        >
                          {label}
                        </HudCommandItem>
                      ))}
                    </HudCommandGroup>
                  </HudCommandList>
                </HudCommand>
              </HudDropdownMenuSubContent>
            </HudDropdownMenuSub>
            <HudDropdownMenuSeparator className="border-border" />
            <HudDropdownMenuItem className="font-mono text-xs text-red-600 uppercase">
              Delete
              <HudDropdownMenuShortcut className="text-foreground-secondary font-mono text-xs">
                ⌘⌫
              </HudDropdownMenuShortcut>
            </HudDropdownMenuItem>
          </HudDropdownMenuGroup>
        </HudDropdownMenuContent>
      </HudDropdownMenu>
    </div>
  )
}
