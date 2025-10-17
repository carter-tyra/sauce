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
    <div className="flex w-full flex-col items-start justify-between rounded-md border px-4 py-3 sm:flex-row sm:items-center">
      <p className="text-sm leading-none font-medium">
        <span className="bg-primary text-primary-foreground mr-2 rounded-lg px-2 py-1 text-xs">
          {label}
        </span>
        <span className="text-muted-foreground">Create a new project</span>
      </p>
      <HudDropdownMenu open={open} onOpenChange={setOpen}>
        <HudDropdownMenuTrigger asChild>
          <HudButton variant="ghost" size="sm">
            <MoreHorizontal />
          </HudButton>
        </HudDropdownMenuTrigger>
        <HudDropdownMenuContent align="end" className="w-[200px]">
          <HudDropdownMenuLabel>Actions</HudDropdownMenuLabel>
          <HudDropdownMenuGroup>
            <HudDropdownMenuItem>Assign to...</HudDropdownMenuItem>
            <HudDropdownMenuItem>Set due date...</HudDropdownMenuItem>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuSub>
              <HudDropdownMenuSubTrigger>Apply label</HudDropdownMenuSubTrigger>
              <HudDropdownMenuSubContent className="p-0">
                <HudCommand>
                  <HudCommandInput
                    placeholder="Filter label..."
                    autoFocus={true}
                    className="h-9"
                  />
                  <HudCommandList>
                    <HudCommandEmpty>No label found.</HudCommandEmpty>
                    <HudCommandGroup>
                      {labels.map((label) => (
                        <HudCommandItem
                          key={label}
                          value={label}
                          onSelect={(value) => {
                            setLabel(value)
                            setOpen(false)
                          }}
                        >
                          {label}
                        </HudCommandItem>
                      ))}
                    </HudCommandGroup>
                  </HudCommandList>
                </HudCommand>
              </HudDropdownMenuSubContent>
            </HudDropdownMenuSub>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuItem className="text-red-600">
              Delete
              <HudDropdownMenuShortcut>⌘⌫</HudDropdownMenuShortcut>
            </HudDropdownMenuItem>
          </HudDropdownMenuGroup>
        </HudDropdownMenuContent>
      </HudDropdownMenu>
    </div>
  )
}
