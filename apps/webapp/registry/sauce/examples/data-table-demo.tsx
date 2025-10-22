"use client"

import * as React from "react"
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table"
import { ArrowUpDown, ChevronDown, MoreHorizontal } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import {
  HudDropdownMenu,
  HudDropdownMenuCheckboxItem,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuLabel,
  HudDropdownMenuSeparator,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import {
  HudTable,
  HudTableBody,
  HudTableCell,
  HudTableHead,
  HudTableHeader,
  HudTableRow,
} from "@/registry/sauce/ui/hud-table"

const data: Payment[] = [
  {
    id: "m5gr84i9",
    amount: 316,
    status: "success",
    email: "ken99@example.com",
  },
  {
    id: "3u1reuv4",
    amount: 242,
    status: "success",
    email: "Abe45@example.com",
  },
  {
    id: "derv1ws0",
    amount: 837,
    status: "processing",
    email: "Monserrat44@example.com",
  },
  {
    id: "5kma53ae",
    amount: 874,
    status: "success",
    email: "Silas22@example.com",
  },
  {
    id: "bhqecj4p",
    amount: 721,
    status: "failed",
    email: "carmella@example.com",
  },
]

export type Payment = {
  id: string
  amount: number
  status: "pending" | "processing" | "success" | "failed"
  email: string
}

export const columns: ColumnDef<Payment>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <HudCheckbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <HudCheckbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
        className="text-foreground-secondary rounded-none font-mono text-xs"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "status",
    header: () => (
      <div className="text-primary/90 font-mono text-xs uppercase">Status</div>
    ),
    cell: ({ row }) => (
      <div className="text-foreground-secondary font-mono text-xs uppercase">
        {row.getValue("status")}
      </div>
    ),
  },
  {
    accessorKey: "email",
    header: ({ column }) => {
      return (
        <HudButton
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="text-primary/90 font-mono text-xs uppercase"
        >
          Email
          <ArrowUpDown className="text-foreground-secondary" />
        </HudButton>
      )
    },
    cell: ({ row }) => (
      <div className="text-foreground-secondary font-mono text-xs lowercase">
        @{row.getValue("email")}
      </div>
    ),
  },
  {
    accessorKey: "amount",
    header: () => (
      <div className="text-primary/90 text-right font-mono text-xs uppercase">
        Amount
      </div>
    ),
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"))

      // Format the amount as a dollar amount
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount)

      return (
        <div className="text-foreground-secondary text-right font-mono text-xs font-medium">
          {formatted}
        </div>
      )
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const payment = row.original

      return (
        <HudDropdownMenu>
          <HudDropdownMenuTrigger asChild>
            <HudButton
              variant="ghost"
              className="text-foreground-secondary h-8 w-8 p-0 font-mono text-xs"
            >
              <span className="sr-only">Open menu</span>
              <MoreHorizontal />
            </HudButton>
          </HudDropdownMenuTrigger>
          <HudDropdownMenuContent align="end">
            <HudDropdownMenuLabel className="text-primary/90 font-mono text-xs uppercase">
              Actions
            </HudDropdownMenuLabel>
            <HudDropdownMenuItem
              onClick={() => navigator.clipboard.writeText(payment.id)}
              className="text-foreground-secondary font-mono text-xs"
            >
              Copy payment ID
            </HudDropdownMenuItem>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs">
              View customer
            </HudDropdownMenuItem>
            <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs">
              View payment details
            </HudDropdownMenuItem>
          </HudDropdownMenuContent>
        </HudDropdownMenu>
      )
    },
  },
]

export default function DataTableDemo() {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  )
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState({})

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  })

  return (
    <div className="w-full">
      <div className="flex items-center py-4">
        <HudInput
          placeholder="Filter emails..."
          value={(table.getColumn("email")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("email")?.setFilterValue(event.target.value)
          }
          className="text-foreground-secondary border-border bg-accent max-w-sm border font-mono text-xs"
        />
        <HudDropdownMenu>
          <HudDropdownMenuTrigger
            asChild
            className="border-border bg-accent border font-mono text-xs"
          >
            <HudButton
              variant="outline"
              className="text-foreground-secondary ml-auto font-mono text-xs uppercase"
            >
              Columns <ChevronDown className="text-foreground-secondary" />
            </HudButton>
          </HudDropdownMenuTrigger>
          <HudDropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => {
                return (
                  <HudDropdownMenuCheckboxItem
                    key={column.id}
                    className="text-foreground-secondary font-mono text-xs capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) =>
                      column.toggleVisibility(!!value)
                    }
                  >
                    {column.id}
                  </HudDropdownMenuCheckboxItem>
                )
              })}
          </HudDropdownMenuContent>
        </HudDropdownMenu>
      </div>
      <div className="overflow-hidden rounded-none border">
        <HudTable>
          <HudTableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <HudTableRow
                key={headerGroup.id}
                className="text-foreground-secondary font-mono text-sm uppercase"
              >
                {headerGroup.headers.map((header) => {
                  return (
                    <HudTableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </HudTableHead>
                  )
                })}
              </HudTableRow>
            ))}
          </HudTableHeader>
          <HudTableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <HudTableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <HudTableCell
                      key={cell.id}
                      className="text-foreground-secondary font-mono text-xs"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </HudTableCell>
                  ))}
                </HudTableRow>
              ))
            ) : (
              <HudTableRow>
                <HudTableCell
                  colSpan={columns.length}
                  className="text-foreground-secondary h-24 text-center font-mono text-xs"
                >
                  No results.
                </HudTableCell>
              </HudTableRow>
            )}
          </HudTableBody>
        </HudTable>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="text-foreground-secondary flex-1 font-mono text-xs">
          {table.getFilteredSelectedRowModel().rows.length} of{" "}
          {table.getFilteredRowModel().rows.length} row(s) selected.
        </div>
        <div className="space-x-2">
          <HudButton
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="text-foreground-secondary border-border bg-accent border font-mono text-xs"
          >
            Previous
          </HudButton>
          <HudButton
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="text-foreground-secondary border-border bg-accent border font-mono text-xs"
          >
            Next
          </HudButton>
        </div>
      </div>
    </div>
  )
}
