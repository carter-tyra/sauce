"use client"

import { Table } from "@tanstack/react-table"
import { Settings2 } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDropdownMenu,
  HudDropdownMenuCheckboxItem,
  HudDropdownMenuContent,
  HudDropdownMenuLabel,
  HudDropdownMenuSeparator,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"

export function DataTableViewOptions<TData>({
  table,
}: {
  table: Table<TData>
}) {
  return (
    <HudDropdownMenu>
      <HudDropdownMenuTrigger asChild>
        <HudButton
          variant="outline"
          size="sm"
          className="ml-auto hidden h-8 lg:flex text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
        >
          <Settings2 />
          View
        </HudButton>
      </HudDropdownMenuTrigger>
      <HudDropdownMenuContent align="end" className="w-[150px]">
        <HudDropdownMenuLabel className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">Toggle columns</HudDropdownMenuLabel>
        <HudDropdownMenuSeparator />
        {table
          .getAllColumns()
          .filter(
            (column) =>
              typeof column.accessorFn !== "undefined" && column.getCanHide()
          )
          .map((column) => {
            return (
              <HudDropdownMenuCheckboxItem
                key={column.id}
                className="capitalize text-foreground-secondary font-mono tracking-[-0.03em]"
                checked={column.getIsVisible()}
                onCheckedChange={(value) => column.toggleVisibility(!!value)}
              >
                {column.id}
              </HudDropdownMenuCheckboxItem>
            )
          })}
      </HudDropdownMenuContent>
    </HudDropdownMenu>
  )
}
