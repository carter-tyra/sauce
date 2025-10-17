"use client"

import * as React from "react"
import { ArrowUp, ArrowDown, Search } from "lucide-react"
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
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  const [sortColumn, setSortColumn] = React.useState<keyof T | null>(null)
  const [sortDirection, setSortDirection] = React.useState<"asc" | "desc">("asc")
  const [filters, setFilters] = React.useState<Record<keyof T, string>>({} as Record<keyof T, string>)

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
      className={cn("font-mono bg-black/50 border-2 border-white/20 hud-corners overflow-auto", className)}
    >
      <table className="w-full">
        <thead>
          <tr className="border-b-2 border-white/20">
            {columns.map((column) => (
              <th key={String(column.key)} className="text-left p-3">
                <div className="space-y-2">
                  <button
                    onClick={() => column.sortable && handleSort(column.key)}
                    className={cn(
                      "flex items-center gap-2 text-xs font-bold text-white/80 uppercase tracking-wider",
                      column.sortable && "hover:text-white cursor-pointer",
                    )}
                  >
                    {column.header}
                    {column.sortable && sortColumn === column.key && (
                      <span className="text-white">
                        {sortDirection === "asc" ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                      </span>
                    )}
                  </button>
                  {column.filterable && (
                    <div className="relative">
                      <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-white/40" />
                      <input
                        type="text"
                        value={filters[column.key] || ""}
                        onChange={(e) => setFilters({ ...filters, [column.key]: e.target.value })}
                        placeholder="Filter..."
                        className="w-full pl-7 pr-2 py-1 bg-black/50 border border-white/20 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-white/40"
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
                onRowClick && "cursor-pointer hover:bg-white/5",
              )}
            >
              {columns.map((column) => (
                <td key={String(column.key)} className="p-3 text-sm text-white/80">
                  {column.render ? column.render(row[column.key], row) : String(row[column.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {sortedData.length === 0 && <div className="p-8 text-center text-sm text-white/60">No data found</div>}
    </div>
  )
}

const HudDataGrid = React.forwardRef(HudDataGridInner) as <T extends Record<string, any>>(
  props: HudDataGridProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> },
) => ReturnType<typeof HudDataGridInner>

export { HudDataGrid }
