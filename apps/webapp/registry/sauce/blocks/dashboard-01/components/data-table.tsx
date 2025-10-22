"use client"

import * as React from "react"
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type UniqueIdentifier,
} from "@dnd-kit/core"
import { restrictToVerticalAxis } from "@dnd-kit/modifiers"
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import {
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
  IconCircleCheckFilled,
  IconDotsVertical,
  IconGripVertical,
  IconLayoutColumns,
  IconLoader,
  IconPlus,
  IconTrendingUp,
} from "@tabler/icons-react"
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
  Row,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import { toast } from "sonner"
import { z } from "zod"

import { useIsMobile } from "@/registry/sauce/hooks/use-mobile"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudChartConfig,
  HudChartContainer,
  HudChartTooltip,
  HudChartTooltipContent,
} from "@/registry/sauce/ui/hud-chart"
import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import {
  HudDrawer,
  HudDrawerClose,
  HudDrawerContent,
  HudDrawerDescription,
  HudDrawerFooter,
  HudDrawerHeader,
  HudDrawerTitle,
  HudDrawerTrigger,
} from "@/registry/sauce/ui/hud-drawer"
import {
  HudDropdownMenu,
  HudDropdownMenuCheckboxItem,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuSeparator,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudSelect,
  HudSelectContent,
  HudSelectItem,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"
import { HudSeparator } from "@/registry/sauce/ui/hud-separator"
import {
  HudTable,
  HudTableBody,
  HudTableCell,
  HudTableHead,
  HudTableHeader,
  HudTableRow,
} from "@/registry/sauce/ui/hud-table"
import {
  HudTabs,
  HudTabsContent,
  HudTabsList,
  HudTabsTrigger,
} from "@/registry/sauce/ui/hud-tabs"

export const schema = z.object({
  id: z.number(),
  header: z.string(),
  type: z.string(),
  status: z.string(),
  target: z.string(),
  limit: z.string(),
  reviewer: z.string(),
})

// Create a separate component for the drag handle
function DragHandle({ id }: { id: number }) {
  const { attributes, listeners } = useSortable({
    id,
  })

  return (
    <HudButton
      {...attributes}
      {...listeners}
      variant="ghost"
      size="icon"
      className="text-muted-foreground size-7 hover:bg-transparent"
    >
      <IconGripVertical className="text-muted-foreground size-3" />
      <span className="sr-only">Drag to reorder</span>
    </HudButton>
  )
}

const columns: ColumnDef<z.infer<typeof schema>>[] = [
  {
    id: "drag",
    header: () => null,
    cell: ({ row }) => <DragHandle id={row.original.id} />,
  },
  {
    id: "select",
    header: ({ table }) => (
      <div className="flex items-center justify-center">
        <HudCheckbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      </div>
    ),
    cell: ({ row }) => (
      <div className="flex items-center justify-center">
        <HudCheckbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "header",
    header: "Header",
    cell: ({ row }) => {
      return <TableCellViewer item={row.original} />
    },
    enableHiding: false,
  },
  {
    accessorKey: "type",
    header: "Section Type",
    cell: ({ row }) => (
      <div className="w-32">
        <HudBadge variant="outline" className="text-muted-foreground px-1.5">
          {row.original.type}
        </HudBadge>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <HudBadge variant="outline" className="text-muted-foreground px-1.5">
        {row.original.status === "Done" ? (
          <IconCircleCheckFilled className="fill-green-500 dark:fill-green-400" />
        ) : (
          <IconLoader />
        )}
        {row.original.status}
      </HudBadge>
    ),
  },
  {
    accessorKey: "target",
    header: () => <div className="w-full text-right">Target</div>,
    cell: ({ row }) => (
      <form
        onSubmit={(e) => {
          e.preventDefault()
          toast.promise(new Promise((resolve) => setTimeout(resolve, 1000)), {
            loading: `Saving ${row.original.header}`,
            success: "Done",
            error: "Error",
          })
        }}
      >
        <HudLabel htmlFor={`${row.original.id}-target`} className="sr-only">
          Target
        </HudLabel>
        <HudInput
          className="hover:bg-input/30 focus-visible:bg-background dark:hover:bg-input/30 dark:focus-visible:bg-input/30 h-8 w-16 border-transparent bg-transparent text-right shadow-none focus-visible:border dark:bg-transparent"
          defaultValue={row.original.target}
          id={`${row.original.id}-target`}
        />
      </form>
    ),
  },
  {
    accessorKey: "limit",
    header: () => <div className="w-full text-right">Limit</div>,
    cell: ({ row }) => (
      <form
        onSubmit={(e) => {
          e.preventDefault()
          toast.promise(new Promise((resolve) => setTimeout(resolve, 1000)), {
            loading: `Saving ${row.original.header}`,
            success: "Done",
            error: "Error",
          })
        }}
      >
        <HudLabel htmlFor={`${row.original.id}-limit`} className="sr-only">
          Limit
        </HudLabel>
        <HudInput
          className="hover:bg-input/30 focus-visible:bg-background dark:hover:bg-input/30 dark:focus-visible:bg-input/30 h-8 w-16 border-transparent bg-transparent text-right shadow-none focus-visible:border dark:bg-transparent"
          defaultValue={row.original.limit}
          id={`${row.original.id}-limit`}
        />
      </form>
    ),
  },
  {
    accessorKey: "reviewer",
    header: "Reviewer",
    cell: ({ row }) => {
      const isAssigned = row.original.reviewer !== "Assign reviewer"

      if (isAssigned) {
        return row.original.reviewer
      }

      return (
        <>
          <HudLabel htmlFor={`${row.original.id}-reviewer`} className="sr-only">
            Reviewer
          </HudLabel>
          <HudSelect>
            <HudSelectTrigger
              className="w-38 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate"
              size="sm"
              id={`${row.original.id}-reviewer`}
            >
              <HudSelectValue placeholder="Assign reviewer" />
            </HudSelectTrigger>
            <HudSelectContent align="end">
              <HudSelectItem value="Eddie Lake">Eddie Lake</HudSelectItem>
              <HudSelectItem value="Jamik Tashpulatov">
                Jamik Tashpulatov
              </HudSelectItem>
            </HudSelectContent>
          </HudSelect>
        </>
      )
    },
  },
  {
    id: "actions",
    cell: () => (
      <HudDropdownMenu>
        <HudDropdownMenuTrigger asChild>
          <HudButton
            variant="ghost"
            className="data-[state=open]:bg-muted text-muted-foreground flex size-8"
            size="icon"
          >
            <IconDotsVertical />
            <span className="sr-only">Open menu</span>
          </HudButton>
        </HudDropdownMenuTrigger>
        <HudDropdownMenuContent align="end" className="w-32">
          <HudDropdownMenuItem>Edit</HudDropdownMenuItem>
          <HudDropdownMenuItem>Make a copy</HudDropdownMenuItem>
          <HudDropdownMenuItem>Favorite</HudDropdownMenuItem>
          <HudDropdownMenuSeparator />
          <HudDropdownMenuItem variant="destructive">
            Delete
          </HudDropdownMenuItem>
        </HudDropdownMenuContent>
      </HudDropdownMenu>
    ),
  },
]

function DraggableRow({ row }: { row: Row<z.infer<typeof schema>> }) {
  const { transform, transition, setNodeRef, isDragging } = useSortable({
    id: row.original.id,
  })

  return (
    <HudTableRow
      data-state={row.getIsSelected() && "selected"}
      data-dragging={isDragging}
      ref={setNodeRef}
      className="relative z-0 data-[dragging=true]:z-10 data-[dragging=true]:opacity-80"
      style={{
        transform: CSS.Transform.toString(transform),
        transition: transition,
      }}
    >
      {row.getVisibleCells().map((cell) => (
        <HudTableCell key={cell.id}>
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </HudTableCell>
      ))}
    </HudTableRow>
  )
}

export function DataTable({
  data: initialData,
}: {
  data: z.infer<typeof schema>[]
}) {
  const [data, setData] = React.useState(() => initialData)
  const [rowSelection, setRowSelection] = React.useState({})
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({})
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  )
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: 10,
  })
  const sortableId = React.useId()
  const sensors = useSensors(
    useSensor(MouseSensor, {}),
    useSensor(TouchSensor, {}),
    useSensor(KeyboardSensor, {})
  )

  const dataIds = React.useMemo<UniqueIdentifier[]>(
    () => data?.map(({ id }) => id) || [],
    [data]
  )

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
      pagination,
    },
    getRowId: (row) => row.id.toString(),
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  })

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (active && over && active.id !== over.id) {
      setData((data) => {
        const oldIndex = dataIds.indexOf(active.id)
        const newIndex = dataIds.indexOf(over.id)
        return arrayMove(data, oldIndex, newIndex)
      })
    }
  }

  return (
    <HudTabs
      defaultValue="outline"
      className="w-full flex-col justify-start gap-6"
    >
      <div className="flex items-center justify-between px-4 lg:px-6">
        <HudLabel
          htmlFor="view-selector"
          className="text-foreground-secondary sr-only font-mono tracking-[-0.03em] uppercase"
        >
          View
        </HudLabel>
        <HudSelect defaultValue="outline">
          <HudSelectTrigger
            className="text-foreground-secondary flex w-fit font-mono text-[11px] tracking-[-0.03em] uppercase @4xl/main:hidden"
            size="sm"
            id="view-selector"
          >
            <HudSelectValue
              placeholder="Select a view"
              className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
            />
          </HudSelectTrigger>
          <HudSelectContent>
            <HudSelectItem
              value="outline"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase"
            >
              Outline
            </HudSelectItem>
            <HudSelectItem
              value="past-performance"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase"
            >
              Past Performance
            </HudSelectItem>
            <HudSelectItem
              value="key-personnel"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase"
            >
              Key Personnel
            </HudSelectItem>
            <HudSelectItem
              value="focus-documents"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase"
            >
              Focus Documents
            </HudSelectItem>
          </HudSelectContent>
        </HudSelect>
        <HudTabsList className="**:data-[slot=badge]:bg-muted-foreground/30 **:data-[slot=badge]: hidden **:data-[slot=badge]:size-5 **:data-[slot=badge]:px-1 @4xl/main:flex">
          <HudTabsTrigger
            value="outline"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase"
          >
            Outline
          </HudTabsTrigger>
          <HudTabsTrigger
            value="past-performance"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase"
          >
            Past Performance{" "}
            <HudBadge
              variant="secondary"
              className="text-foreground-secondary rounded-none font-mono text-xs tracking-[-0.03em] uppercase"
            >
              3
            </HudBadge>
          </HudTabsTrigger>
          <HudTabsTrigger
            value="key-personnel"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase"
          >
            Key Personnel{" "}
            <HudBadge
              variant="secondary"
              className="text-foreground-secondary rounded-none font-mono text-xs tracking-[-0.03em] uppercase"
            >
              2
            </HudBadge>
          </HudTabsTrigger>
          <HudTabsTrigger
            value="focus-documents"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase"
          >
            Focus Documents
          </HudTabsTrigger>
        </HudTabsList>
        <div className="flex items-center gap-2">
          <HudDropdownMenu>
            <HudDropdownMenuTrigger asChild>
              <HudButton
                variant="hologram"
                size="sm"
                className="text-foreground-secondary border-border border font-mono text-xs tracking-[-0.03em] uppercase"
              >
                <IconLayoutColumns className="text-foreground-secondary" />
                <span className="text-foreground-secondary hidden font-mono text-xs tracking-[-0.03em] uppercase lg:inline">
                  Customize Columns
                </span>
                <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase lg:hidden">
                  Columns
                </span>
                <IconChevronDown className="text-foreground-secondary" />
              </HudButton>
            </HudDropdownMenuTrigger>
            <HudDropdownMenuContent
              align="end"
              className="text-foreground-secondary w-56 font-mono tracking-[-0.03em] uppercase"
            >
              {table
                .getAllColumns()
                .filter(
                  (column) =>
                    typeof column.accessorFn !== "undefined" &&
                    column.getCanHide()
                )
                .map((column) => {
                  return (
                    <HudDropdownMenuCheckboxItem
                      key={column.id}
                      className="text-foreground-secondary font-mono tracking-[-0.03em] capitalize"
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
          <HudButton
            variant="bracketed"
            size="sm"
            className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
          >
            <IconPlus className="text-foreground-secondary" />
            <span className="text-foreground-secondary hidden font-mono tracking-[-0.03em] uppercase lg:inline">
              Add Section
            </span>
          </HudButton>
        </div>
      </div>
      <HudTabsContent
        value="outline"
        className="relative flex flex-col gap-4 overflow-auto px-4 lg:px-6"
      >
        <div className="overflow-hidden border">
          <DndContext
            collisionDetection={closestCenter}
            modifiers={[restrictToVerticalAxis]}
            onDragEnd={handleDragEnd}
            sensors={sensors}
            id={sortableId}
          >
            <HudTable>
              <HudTableHeader className="bg-muted sticky top-0 z-10">
                {table.getHeaderGroups().map((headerGroup) => (
                  <HudTableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      return (
                        <HudTableHead
                          key={header.id}
                          colSpan={header.colSpan}
                          className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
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
              <HudTableBody className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase **:data-[slot=table-cell]:first:w-8">
                {table.getRowModel().rows?.length ? (
                  <SortableContext
                    items={dataIds}
                    strategy={verticalListSortingStrategy}
                  >
                    {table.getRowModel().rows.map((row) => (
                      <DraggableRow key={row.id} row={row} />
                    ))}
                  </SortableContext>
                ) : (
                  <HudTableRow>
                    <HudTableCell
                      colSpan={columns.length}
                      className="text-foreground-secondary h-24 text-center font-mono tracking-[-0.03em] uppercase"
                    >
                      No results.
                    </HudTableCell>
                  </HudTableRow>
                )}
              </HudTableBody>
            </HudTable>
          </DndContext>
        </div>
        <div className="flex items-center justify-between px-4">
          <div className="text-foreground-secondary hidden flex-1 font-mono text-sm tracking-[-0.03em] uppercase lg:flex">
            {table.getFilteredSelectedRowModel().rows.length} of{" "}
            {table.getFilteredRowModel().rows.length} row(s) selected.
          </div>
          <div className="flex w-full items-center gap-8 lg:w-fit">
            <div className="hidden items-center gap-2 lg:flex">
              <HudLabel
                htmlFor="rows-per-page"
                className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
              >
                Rows per page
              </HudLabel>
              <HudSelect
                value={`${table.getState().pagination.pageSize}`}
                onValueChange={(value) => {
                  table.setPageSize(Number(value))
                }}
              >
                <HudSelectTrigger
                  size="sm"
                  className="text-foreground-secondary w-20 font-mono tracking-[-0.03em] uppercase"
                  id="rows-per-page"
                >
                  <HudSelectValue
                    placeholder={table.getState().pagination.pageSize}
                    className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                  />
                </HudSelectTrigger>
                <HudSelectContent
                  side="top"
                  className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                >
                  {[10, 20, 30, 40, 50].map((pageSize) => (
                    <HudSelectItem
                      key={pageSize}
                      value={`${pageSize}`}
                      className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                    >
                      {pageSize}
                    </HudSelectItem>
                  ))}
                </HudSelectContent>
              </HudSelect>
            </div>
            <div className="text-foreground-secondary flex w-fit items-center justify-center font-mono tracking-[-0.03em] uppercase">
              Page {table.getState().pagination.pageIndex + 1} of{" "}
              {table.getPageCount()}
            </div>
            <div className="ml-auto flex items-center gap-2 lg:ml-0">
              <HudButton
                variant="outline"
                className="text-foreground-secondary hidden h-8 w-8 p-0 font-mono tracking-[-0.03em] uppercase lg:flex"
                onClick={() => table.setPageIndex(0)}
                disabled={!table.getCanPreviousPage()}
              >
                <span className="sr-only">Go to first page</span>
                <IconChevronsLeft className="text-foreground-secondary" />
              </HudButton>
              <HudButton
                variant="outline"
                className="text-foreground-secondary size-8 font-mono tracking-[-0.03em] uppercase"
                size="icon"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                <span className="sr-only">Go to previous page</span>
                <IconChevronLeft className="text-foreground-secondary" />
              </HudButton>
              <HudButton
                variant="outline"
                className="text-foreground-secondary size-8 font-mono tracking-[-0.03em] uppercase"
                size="icon"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                <span className="sr-only">Go to next page</span>
                <IconChevronRight className="text-foreground-secondary" />
              </HudButton>
              <HudButton
                variant="outline"
                className="text-foreground-secondary hidden size-8 font-mono tracking-[-0.03em] uppercase lg:flex"
                size="icon"
                onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                disabled={!table.getCanNextPage()}
              >
                <span className="sr-only">Go to last page</span>
                <IconChevronsRight className="text-foreground-secondary" />
              </HudButton>
            </div>
          </div>
        </div>
      </HudTabsContent>
      <HudTabsContent
        value="past-performance"
        className="flex flex-col px-4 lg:px-6"
      >
        <div className="aspect-video w-full flex-1 border border-dashed"></div>
      </HudTabsContent>
      <HudTabsContent
        value="key-personnel"
        className="flex flex-col px-4 lg:px-6"
      >
        <div className="aspect-video w-full flex-1 border border-dashed"></div>
      </HudTabsContent>
      <HudTabsContent
        value="focus-documents"
        className="flex flex-col px-4 lg:px-6"
      >
        <div className="aspect-video w-full flex-1 border border-dashed"></div>
      </HudTabsContent>
    </HudTabs>
  )
}

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
]

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--primary)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--primary)",
  },
} satisfies HudChartConfig

function TableCellViewer({ item }: { item: z.infer<typeof schema> }) {
  const isMobile = useIsMobile()

  return (
    <HudDrawer direction={isMobile ? "bottom" : "right"}>
      <HudDrawerTrigger asChild>
        <HudButton
          variant="link"
          className="text-foreground-secondary w-fit px-0 text-left font-mono tracking-[-0.03em] uppercase"
        >
          {item.header}
        </HudButton>
      </HudDrawerTrigger>
      <HudDrawerContent>
        <HudDrawerHeader className="gap-1">
          <HudDrawerTitle className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">
            {item.header}
          </HudDrawerTitle>
          <HudDrawerDescription className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">
            Showing total visitors for the last 6 months
          </HudDrawerDescription>
        </HudDrawerHeader>
        <div className="flex flex-col gap-4 overflow-y-auto px-4 text-sm">
          {!isMobile && (
            <>
              <HudChartContainer config={chartConfig}>
                <AreaChart
                  accessibilityLayer
                  data={chartData}
                  margin={{
                    left: 0,
                    right: 10,
                  }}
                >
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => value.slice(0, 3)}
                    hide
                  />
                  <HudChartTooltip
                    cursor={false}
                    content={<HudChartTooltipContent indicator="dot" />}
                  />
                  <Area
                    dataKey="mobile"
                    type="natural"
                    fill="var(--color-mobile)"
                    fillOpacity={0.6}
                    stroke="var(--color-mobile)"
                    stackId="a"
                  />
                  <Area
                    dataKey="desktop"
                    type="natural"
                    fill="var(--color-desktop)"
                    fillOpacity={0.4}
                    stroke="var(--color-desktop)"
                    stackId="a"
                  />
                </AreaChart>
              </HudChartContainer>
              <HudSeparator />
              <div className="grid gap-2">
                <div className="text-foreground-secondary flex gap-2 font-mono leading-none tracking-[-0.03em] uppercase">
                  Trending up by 5.2% this month{" "}
                  <IconTrendingUp className="text-foreground-secondary size-4" />
                </div>
                <div className="text-foreground-secondary font-mono tracking-[-0.03em]">
                  Showing total visitors for the last 6 months. This is just
                  some random text to test the layout. It spans multiple lines
                  and should wrap around.
                </div>
              </div>
              <HudSeparator />
            </>
          )}
          <form className="flex flex-col gap-4">
            <div className="flex flex-col gap-3">
              <HudLabel
                htmlFor="header"
                className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
              >
                Header
              </HudLabel>
              <HudInput
                id="header"
                defaultValue={item.header}
                className="text-foreground-secondary font-mono tracking-[-0.03em]"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-3">
                <HudLabel
                  htmlFor="type"
                  className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                >
                  Type
                </HudLabel>
                <HudSelect defaultValue={item.type}>
                  <HudSelectTrigger
                    id="type"
                    className="text-foreground-secondary w-full font-mono tracking-[-0.03em] uppercase"
                  >
                    <HudSelectValue
                      placeholder="Select a type"
                      className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                    />
                  </HudSelectTrigger>
                  <HudSelectContent>
                    <HudSelectItem
                      value="Table of Contents"
                      className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                    >
                      Table of Contents
                    </HudSelectItem>
                    <HudSelectItem
                      value="Executive Summary"
                      className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                    >
                      Executive Summary
                    </HudSelectItem>
                    <HudSelectItem
                      value="Technical Approach"
                      className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                    >
                      Technical Approach
                    </HudSelectItem>
                    <HudSelectItem
                      value="Design"
                      className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                    >
                      Design
                    </HudSelectItem>
                    <HudSelectItem
                      value="Capabilities"
                      className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                    >
                      Capabilities
                    </HudSelectItem>
                    <HudSelectItem
                      value="Focus Documents"
                      className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                    >
                      Focus Documents
                    </HudSelectItem>
                    <HudSelectItem
                      value="Narrative"
                      className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                    >
                      Narrative
                    </HudSelectItem>
                    <HudSelectItem
                      value="Cover Page"
                      className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                    >
                      Cover Page
                    </HudSelectItem>
                  </HudSelectContent>
                </HudSelect>
              </div>
              <div className="flex flex-col gap-3">
                <HudLabel
                  htmlFor="status"
                  className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                >
                  Status
                </HudLabel>
                <HudSelect defaultValue={item.status}>
                  <HudSelectTrigger
                    id="status"
                    className="text-foreground-secondary w-full font-mono tracking-[-0.03em] uppercase"
                  >
                    <HudSelectValue
                      placeholder="Select a status"
                      className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                    />
                  </HudSelectTrigger>
                  <HudSelectContent>
                    <HudSelectItem
                      value="Done"
                      className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                    >
                      Done
                    </HudSelectItem>
                    <HudSelectItem
                      value="In Progress"
                      className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                    >
                      In Progress
                    </HudSelectItem>
                    <HudSelectItem
                      value="Not Started"
                      className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                    >
                      Not Started
                    </HudSelectItem>
                  </HudSelectContent>
                </HudSelect>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-3">
                <HudLabel
                  htmlFor="target"
                  className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                >
                  Target
                </HudLabel>
                <HudInput
                  id="target"
                  defaultValue={item.target}
                  className="text-foreground-secondary font-mono tracking-[-0.03em]"
                />
              </div>
              <div className="flex flex-col gap-3">
                <HudLabel
                  htmlFor="limit"
                  className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                >
                  Limit
                </HudLabel>
                <HudInput
                  id="limit"
                  defaultValue={item.limit}
                  className="text-foreground-secondary font-mono tracking-[-0.03em]"
                />
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <HudLabel
                htmlFor="reviewer"
                className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
              >
                Reviewer
              </HudLabel>
              <HudSelect defaultValue={item.reviewer}>
                <HudSelectTrigger
                  id="reviewer"
                  className="text-foreground-secondary w-full font-mono tracking-[-0.03em] uppercase"
                >
                  <HudSelectValue
                    placeholder="Select a reviewer"
                    className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                  />
                </HudSelectTrigger>
                <HudSelectContent>
                  <HudSelectItem
                    value="Eddie Lake"
                    className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                  >
                    Eddie Lake
                  </HudSelectItem>
                  <HudSelectItem
                    value="Jamik Tashpulatov"
                    className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                  >
                    Jamik Tashpulatov
                  </HudSelectItem>
                  <HudSelectItem
                    value="Emily Whalen"
                    className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                  >
                    Emily Whalen
                  </HudSelectItem>
                </HudSelectContent>
              </HudSelect>
            </div>
          </form>
        </div>
        <HudDrawerFooter>
          <HudButton className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">
            Submit
          </HudButton>
          <HudDrawerClose asChild>
            <HudButton
              variant="outline"
              className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
            >
              Done
            </HudButton>
          </HudDrawerClose>
        </HudDrawerFooter>
      </HudDrawerContent>
    </HudDrawer>
  )
}
