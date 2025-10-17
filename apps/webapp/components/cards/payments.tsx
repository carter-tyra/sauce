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
import { MoreHorizontalIcon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCard,
  HudCardAction,
  HudCardContent,
  HudCardDescription,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"
import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuLabel,
  HudDropdownMenuSeparator,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"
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
    id: "bhqecj4p",
    amount: 721,
    status: "failed",
    email: "carmella@example.com",
  },
  {
    id: "k9f2m3n4",
    amount: 450,
    status: "pending",
    email: "jason78@example.com",
  },
  {
    id: "p5q6r7s8",
    amount: 1280,
    status: "success",
    email: "sarah23@example.com",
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
        className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary rounded-none"
      />
    ),
    cell: ({ row }) => (
      <HudCheckbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
        className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary rounded-none"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <div className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary">{row.getValue("status")}</div>
    ),
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => <div className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary">{row.getValue("email")}</div>,
  },
  {
    accessorKey: "amount",
    header: () => <div className="text-right text-[11px] font-mono tracking-[-0.03em] uppercase text-primary/90">Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"))

      // Format the amount as a dollar amount
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount)

      return <div className="text-right text-[11px] font-mono tracking-[-0.03em] text-primary/90">{formatted}</div>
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
            <HudButton variant="ghost" className="size-8 p-0 text-[11px] font-mono uppercase tracking-[-0.03em] text-primary/90">
              <span className="sr-only">Open menu</span>
              <MoreHorizontalIcon />
            </HudButton>
          </HudDropdownMenuTrigger>
          <HudDropdownMenuContent align="end" className="space-y-2">
            <HudDropdownMenuLabel className="text-[11px] font-mono tracking-[-0.03em] uppercase text-foreground-secondary">Actions</HudDropdownMenuLabel>
            <HudDropdownMenuItem
              onClick={() => navigator.clipboard.writeText(payment.id)}
              className="text-[11px] font-mono tracking-[-0.03em] text-primary/90"
            >
              Copy payment ID
            </HudDropdownMenuItem>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuItem className="text-[11px] font-mono tracking-[-0.03em] text-primary/90">View customer</HudDropdownMenuItem>
            <HudDropdownMenuItem className="text-[11px] font-mono tracking-[-0.03em] text-primary/90">View payment details</HudDropdownMenuItem>
          </HudDropdownMenuContent>
        </HudDropdownMenu>
      )
    },
  },
]

export function CardsPayments() {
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
    <HudCard>
      <HudCardHeader>
        <HudCardTitle className="text-[12px] font-brut-bold uppercase -tracking-wide mb-0 pb-0">Payments</HudCardTitle>
        <HudCardDescription className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary">Manage your payments.</HudCardDescription>
        <HudCardAction>
          <HudButton variant="secondary" size="sm" className="shadow-none text-[11px] font-mono uppercase tracking-[-0.03em] text-foreground-secondary">
            Add Payment
          </HudButton>
        </HudCardAction>
      </HudCardHeader>
      <HudCardContent className="flex flex-col gap-4">
        <div className="overflow-hidden  border">
          <HudTable>
            <HudTableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <HudTableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    return (
                      <HudTableHead
                        key={header.id}
                        className="data-[name=actions]:w-10 data-[name=amount]:w-24 data-[name=select]:w-10 data-[name=status]:w-24 [&:has([role=checkbox])]:pl-3 font-mono text-[11px] tracking-[-0.03em] uppercase text-primary/90"
                        data-name={header.id}
                      >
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
                        className="data-[name=actions]:w-10 data-[name=amount]:w-24 data-[name=select]:w-10 data-[name=status]:w-24 [&:has([role=checkbox])]:pl-3 font-mono text-[11px] tracking-[-0.03em] text-foreground-secondary"
                        data-name={cell.column.id}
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
                    className="h-24 text-center text-[11px] font-mono tracking-[-0.03em] text-primary/90"
                  >
                    No results.
                  </HudTableCell>
                </HudTableRow>
              )}
            </HudTableBody>
          </HudTable>
        </div>
        <div className="flex items-center justify-end gap-2">
          <div className="text-foreground-secondary flex-1 text-[11px] font-mono tracking-[-0.03em]">
            {table.getFilteredSelectedRowModel().rows.length} of{" "}
            {table.getFilteredRowModel().rows.length} row(s) selected.
          </div>
          <div className="flex gap-2">
            <HudButton
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="text-[11px] font-mono uppercase tracking-[-0.03em] text-primary/90 border border-border"
            >
              Previous
            </HudButton>
            <HudButton
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="text-[11px] font-mono uppercase tracking-[-0.03em] text-primary/90 border border-border hover:bg-accent"
            >
              Next
            </HudButton>
          </div>
        </div>
      </HudCardContent>
    </HudCard>
  )
}
