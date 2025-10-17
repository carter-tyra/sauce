"use client"

import { Row } from "@tanstack/react-table"
import { MoreHorizontal } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuRadioGroup,
  HudDropdownMenuRadioItem,
  HudDropdownMenuSeparator,
  HudDropdownMenuShortcut,
  HudDropdownMenuSub,
  HudDropdownMenuSubContent,
  HudDropdownMenuSubTrigger,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"

import { labels } from "../data/data"
import { taskSchema } from "../data/schema"

interface DataTableRowActionsProps<TData> {
  row: Row<TData>
}

export function DataTableRowActions<TData>({
  row,
}: DataTableRowActionsProps<TData>) {
  const task = taskSchema.parse(row.original)

  return (
    <HudDropdownMenu>
      <HudDropdownMenuTrigger asChild>
        <HudButton
          variant="ghost"
          size="icon"
          className="data-[state=open]:bg-muted size-8 text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
        >
          <MoreHorizontal className="text-foreground-secondary" />
          <span className="sr-only">Open menu</span>
        </HudButton>
      </HudDropdownMenuTrigger>
      <HudDropdownMenuContent align="end" className="w-[160px]">
        <HudDropdownMenuItem className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">Edit</HudDropdownMenuItem>
        <HudDropdownMenuItem className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">Make a copy</HudDropdownMenuItem>
        <HudDropdownMenuItem className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">Favorite</HudDropdownMenuItem>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuSub>
          <HudDropdownMenuSubTrigger className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">Labels</HudDropdownMenuSubTrigger>
          <HudDropdownMenuSubContent>
            <HudDropdownMenuRadioGroup value={task.label}>
              {labels.map((label) => (
                <HudDropdownMenuRadioItem key={label.value} value={label.value} className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">
                  {label.label}
                </HudDropdownMenuRadioItem>
              ))}
            </HudDropdownMenuRadioGroup>
          </HudDropdownMenuSubContent>
        </HudDropdownMenuSub>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuItem variant="destructive">
          <span className="text-destructive font-mono tracking-[-0.03em] uppercase">Delete</span>
          <HudDropdownMenuShortcut className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">⌘⌫</HudDropdownMenuShortcut>
        </HudDropdownMenuItem>
      </HudDropdownMenuContent>
    </HudDropdownMenu>
  )
}
