"use client"

import * as React from "react"
import { ArrowDown, ArrowUp, Search } from "lucide-react"

import { cn } from "@/lib/utils"

export interface HudDataGridColumn<T> {
  key: keyof T
  header: string
  sortable?: boolean
  filterable?: boolean
  render?: (value: T[keyof T], row: T) => React.ReactNode
}

export interface HudDataGridProps<T> {
  data: T[]
  columns: HudDataGridColumn<T>[]
  onRowClick?: (row: T) => void
  className?: string
}

function HudDataGridInner<T extends Record<string, any>>(
  { data, columns, onRowClick, className }: HudDataGridProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>
) {
  const [sortColumn, setSortColumn] = React.useState<keyof T | null>(null)
  const [sortDirection, setSortDirection] = React.useState<"asc" | "desc">(
    "asc"
  )
  const [filters, setFilters] = React.useState<Record<keyof T, string>>(
    {} as Record<keyof T, string>
  )

  const handleSort = (column: keyof T) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortColumn(column)
      setSortDirection("asc")
    }
  }

  const filteredData = React.useMemo(() => {
    return data.filter((row) => {
      return Object.entries(filters).every(([key, value]) => {
        if (!value) return true
        const cellValue = String(row[key as keyof T]).toLowerCase()
        return cellValue.includes(value.toLowerCase())
      })
    })
  }, [data, filters])

  const sortedData = React.useMemo(() => {
    if (!sortColumn) return filteredData

    return [...filteredData].sort((a, b) => {
      const aValue = a[sortColumn]
      const bValue = b[sortColumn]

      if (aValue < bValue) return sortDirection === "asc" ? -1 : 1
      if (aValue > bValue) return sortDirection === "asc" ? 1 : -1
      return 0
    })
  }, [filteredData, sortColumn, sortDirection])

  return (
    <div
      ref={ref}
      className={cn(
        "hud-corners overflow-auto border-2 border-white/20 bg-black/50 font-mono",
        className
      )}
    >
      <table className="w-full">
        <thead>
          <tr className="border-b-2 border-white/20">
            {columns.map((column) => (
              <th key={String(column.key)} className="p-3 text-left">
                <div className="space-y-2">
                  <button
                    onClick={() => column.sortable && handleSort(column.key)}
                    className={cn(
                      "flex items-center gap-2 text-xs font-bold tracking-wider text-white/80 uppercase",
                      column.sortable && "cursor-pointer hover:text-white"
                    )}
                  >
                    {column.header}
                    {column.sortable && sortColumn === column.key && (
                      <span className="text-white">
                        {sortDirection === "asc" ? (
                          <ArrowUp className="h-3 w-3" />
                        ) : (
                          <ArrowDown className="h-3 w-3" />
                        )}
                      </span>
                    )}
                  </button>
                  {column.filterable && (
                    <div className="relative">
                      <Search className="absolute top-1/2 left-2 h-3 w-3 -translate-y-1/2 text-white/40" />
                      <input
                        type="text"
                        value={filters[column.key] || ""}
                        onChange={(e) =>
                          setFilters({
                            ...filters,
                            [column.key]: e.target.value,
                          })
                        }
                        placeholder="Filter..."
                        className="w-full border border-white/20 bg-black/50 py-1 pr-2 pl-7 text-xs text-white placeholder:text-white/40 focus:border-white/40 focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              onClick={() => onRowClick?.(row)}
              className={cn(
                "border-b border-white/10 transition-colors",
                onRowClick && "cursor-pointer hover:bg-white/5"
              )}
            >
              {columns.map((column) => (
                <td
                  key={String(column.key)}
                  className="p-3 text-sm text-white/80"
                >
                  {column.render
                    ? column.render(row[column.key], row)
                    : String(row[column.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {sortedData.length === 0 && (
        <div className="p-8 text-center text-sm text-white/60">
          No data found
        </div>
      )}
    </div>
  )
}

const HudDataGrid = React.forwardRef(HudDataGridInner) as <
  T extends Record<string, any>,
>(
  props: HudDataGridProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> }
) => ReturnType<typeof HudDataGridInner>

export { HudDataGrid }
