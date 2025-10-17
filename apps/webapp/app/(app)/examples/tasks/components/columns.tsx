"use client"

import { ColumnDef } from "@tanstack/react-table"

import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"

import { labels, priorities, statuses } from "../data/data"
import { Task } from "../data/schema"
import { DataTableColumnHeader } from "./data-table-column-header"
import { DataTableRowActions } from "./data-table-row-actions"

export const columns: ColumnDef<Task>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <HudCheckbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value as boolean)}
        aria-label="Select all"
        className="translate-y-[2px] rounded-none"
      />
    ),
    cell: ({ row }) => (
      <HudCheckbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value as unknown as boolean)}
        aria-label="Select row"
        className="translate-y-[2px] rounded-none"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "id",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Task" />
    ),
    cell: ({ row }) => <div className="w-[80px] text-foreground-secondary font-mono tracking-[-0.03em] uppercase">{row.getValue("id")}</div>,
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "title",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Title" />
    ),
    cell: ({ row }) => {
      const label = labels.find((label) => label.value === row.original.label)

      return (
        <div className="flex gap-2">
          {label && <HudBadge variant="outline">{label.label}</HudBadge>}
          <span className="max-w-[500px] truncate font-medium text-foreground-secondary font-mono tracking-[-0.03em] uppercase">
            {row.getValue("title")}
          </span>
        </div>
      )
    },
  },
  {
    accessorKey: "status",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
    cell: ({ row }) => {
      const status = statuses.find(
        (status) => status.value === row.getValue("status")
      )

      if (!status) {
        return null
      }

      return (
        <div className="flex w-[100px] items-center gap-2 text-foreground-secondary font-mono tracking-[-0.03em] uppercase">
          {status.icon && (
            <status.icon className="text-muted-foreground size-4" />
          )}
          <span className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">{status.label}</span>
        </div>
      )
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
  {
    accessorKey: "priority",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Priority" />
    ),
    cell: ({ row }) => {
      const priority = priorities.find(
        (priority) => priority.value === row.getValue("priority")
      )

      if (!priority) {
        return null
      }

      return (
        <div className="flex items-center gap-2 text-foreground-secondary font-mono tracking-[-0.03em] uppercase">
          {priority.icon && (
            <priority.icon className="text-muted-foreground size-4" />
          )}
          <span className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">{priority.label}</span>
        </div>
      )
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
  {
    id: "actions",
    cell: ({ row }) => <DataTableRowActions row={row} />,
  },
]
