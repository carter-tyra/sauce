import { Table } from "@tanstack/react-table"
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudSelect, HudSelectContent, HudSelectItem, HudSelectTrigger, HudSelectValue } from "@/registry/sauce/ui/hud-select"

interface DataTablePaginationProps<TData> {
  table: Table<TData>
}

export function DataTablePagination<TData>({
  table,
}: DataTablePaginationProps<TData>) {
  return (
    <div className="flex items-center justify-between px-2">
      <div className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase flex-1 text-sm">
        {table.getFilteredSelectedRowModel().rows.length} of{" "}
        {table.getFilteredRowModel().rows.length} row(s) selected.
      </div>
      <div className="flex items-center space-x-6 lg:space-x-8">
        <div className="flex items-center space-x-2">
          <p className="text-sm font-medium text-foreground-secondary font-mono tracking-[-0.03em] uppercase">Rows per page</p>
          <HudSelect
            value={`${table.getState().pagination.pageSize}`}
            onValueChange={(value) => {
              table.setPageSize(Number(value))
            }}
          >
            <HudSelectTrigger className="h-8 w-[70px] text-foreground-secondary font-mono tracking-[-0.03em] uppercase">
              <HudSelectValue placeholder={table.getState().pagination.pageSize} />
            </HudSelectTrigger>
            <HudSelectContent side="top">
              {[10, 20, 25, 30, 40, 50].map((pageSize) => (
                <HudSelectItem key={pageSize} value={`${pageSize}`} className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">
                  {pageSize}
                </HudSelectItem>
              ))}
            </HudSelectContent>
          </HudSelect>
        </div>
        <div className="flex w-[100px] items-center justify-center text-sm font-medium text-foreground-secondary font-mono tracking-[-0.03em] uppercase">
          Page {table.getState().pagination.pageIndex + 1} of{" "}
          {table.getPageCount()}
        </div>
        <div className="flex items-center space-x-2">
          <HudButton
            variant="outline"
            size="icon"
            className="hidden size-8 lg:flex text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
          >
            <span className="sr-only">Go to first page</span>
            <ChevronsLeft className="text-foreground-secondary" />
          </HudButton>
          <HudButton
            variant="outline"
            size="icon"
            className="size-8 text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <span className="sr-only">Go to previous page</span>
            <ChevronLeft className="text-foreground-secondary" />
          </HudButton>
          <HudButton
            variant="outline"
            size="icon"
            className="size-8 text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            <span className="sr-only">Go to next page</span>
            <ChevronRight className="text-foreground-secondary" />
          </HudButton>
          <HudButton
            variant="outline"
            size="icon"
            className="hidden size-8 lg:flex text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            disabled={!table.getCanNextPage()}
          >
            <span className="sr-only">Go to last page</span>
            <ChevronsRight />
          </HudButton>
        </div>
      </div>
    </div>
  )
}
