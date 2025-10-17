"use client"

import * as React from "react"
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table"

import {
  HudTable,
  HudTableBody,
  HudTableCell,
  HudTableRow,
  HudTableHead,
  HudTableHeader,
} from "@/registry/sauce/ui/hud-table"

import { DataTablePagination } from "./data-table-pagination"
import { DataTableToolbar } from "./data-table-toolbar"

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
}

export function DataTable<TData, TValue>({
  columns,
  data,
}: DataTableProps<TData, TValue>) {
  const [rowSelection, setRowSelection] = React.useState({})
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({})
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  )
  const [sorting, setSorting] = React.useState<SortingState>([])

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
    },
    initialState: {
      pagination: {
        pageSize: 25,
      },
    },
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  })

  return (
    <div className="flex flex-col gap-4">
      <DataTableToolbar table={table} />
      <div className="overflow-hidden  border">
        <HudTable>
          <HudTableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <HudTableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <HudTableHead key={header.id} colSpan={header.colSpan} className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">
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
                    <HudTableCell key={cell.id} className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">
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
                  className="h-24 text-center text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                >
                  No results.
                </HudTableCell>
              </HudTableRow>
            )}
          </HudTableBody>
        </HudTable>
      </div>
      <DataTablePagination table={table} />
    </div>
  )
}
