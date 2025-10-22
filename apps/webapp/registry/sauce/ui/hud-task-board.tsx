"use client"

import * as React from "react"
import { VariantProps } from "class-variance-authority"
import { AlertTriangle, CalendarDays, Clock3, Plus } from "lucide-react"

import { cn } from "@/lib/utils"

import { HudAvatar, HudAvatarFallback, HudAvatarImage } from "./hud-avatar"
import { HudBadge } from "./hud-badge"
import { HudProgress } from "./hud-progress"
import { HudScrollArea } from "./hud-scroll-area"

export interface HudTaskBoardTag {
  label: string
  variant?:
    | "default"
    | "secondary"
    | "outline"
    | "destructive"
    | "success"
    | "warning"
    | "hud"
}

export interface HudTaskAssignee {
  id: string
  name: string
  initials?: string
  avatarUrl?: string
  status?: "online" | "offline" | "away" | "busy"
}

export type HudTaskPriority = "low" | "medium" | "high" | "critical"

export interface HudTask {
  id: string
  columnId: string
  title: string
  description?: string
  tags?: HudTaskBoardTag[]
  priority?: HudTaskPriority
  progress?: number
  dueDate?: string | Date
  updatedAt?: string | Date
  assignees?: HudTaskAssignee[] | React.ReactNode
  meta?: React.ReactNode
  footer?: React.ReactNode
  actions?: React.ReactNode
  data?: React.ReactNode
}

export interface HudTaskBoardColumn {
  id: string
  title: string
  description?: string
  limit?: number
  accent?: string
  footer?: React.ReactNode
  emptyState?: React.ReactNode
  actions?: React.ReactNode
}

export interface HudTaskBoardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  columns: HudTaskBoardColumn[]
  tasks: HudTask[]
  title?: string
  description?: string
  headerActions?: React.ReactNode
  onTaskClick?: (task: HudTask) => void
  onAddTask?: (columnId: string) => void
  renderTask?: (task: HudTask) => React.ReactNode
  emptyBoardState?: React.ReactNode
  height?: number | string
  dense?: boolean
}

const priorityAccent: Record<HudTaskPriority, string> = {
  low: "border-blue-500/40 text-blue-300",
  medium: "border-slate-500/40 text-slate-200",
  high: "border-yellow-500/50 text-yellow-300",
  critical:
    "border-red-500/60 text-red-300 shadow-[0_0_12px_rgba(255,0,0,0.2)]",
}

const relativeFormatter = new Intl.RelativeTimeFormat(undefined, {
  numeric: "auto",
})
const absoluteFormatter = new Intl.DateTimeFormat(undefined, {
  year: "numeric",
  month: "short",
  day: "numeric",
})

const formatDueDate = (dueDate?: string | Date) => {
  if (!dueDate) return null
  const date = typeof dueDate === "string" ? new Date(dueDate) : dueDate
  if (Number.isNaN(date.getTime()))
    return typeof dueDate === "string" ? dueDate : null

  const diffMs = date.getTime() - Date.now()
  const diffDays = diffMs / (1000 * 60 * 60 * 24)

  if (Math.abs(diffDays) < 7) {
    return relativeFormatter.format(Math.round(diffDays), "day")
  }

  return absoluteFormatter.format(date)
}

const renderAssignees = (assignees?: HudTaskAssignee[] | React.ReactNode) => {
  if (!assignees) return null
  if (React.isValidElement(assignees))
    return <div className="flex items-center gap-2">{assignees}</div>
  if (!Array.isArray(assignees) || assignees.length === 0) return null

  return (
    <div className="flex items-center gap-2">
      <div className="flex -space-x-2">
        {assignees.map((assignee) => (
          <HudAvatar key={assignee.id}>
            <HudAvatarImage src={assignee.avatarUrl} />
            <HudAvatarFallback>
              {assignee.initials ?? assignee.name.slice(0, 2).toUpperCase()}
            </HudAvatarFallback>
          </HudAvatar>
        ))}
      </div>
    </div>
  )
}

const HudTaskBoard = React.forwardRef<HTMLDivElement, HudTaskBoardProps>(
  (
    {
      className,
      columns,
      tasks,
      title = "Task Board",
      description,
      headerActions,
      onTaskClick,
      onAddTask,
      renderTask,
      emptyBoardState,
      height = 480,
      dense = false,
      ...props
    },
    ref
  ) => {
    const groupedTasks = React.useMemo(() => {
      const map = new Map<string, HudTask[]>()
      columns.forEach((column) => {
        map.set(column.id, [])
      })
      tasks.forEach((task) => {
        const bucket = map.get(task.columnId)
        if (!bucket) {
          map.set(task.columnId, [task])
          return
        }
        bucket.push(task)
      })
      return map
    }, [columns, tasks])

    const content = (
      <div className="flex min-h-full gap-4 px-4 py-4">
        {columns.map((column) => {
          const columnTasks = groupedTasks.get(column.id) ?? []
          const limitReached =
            typeof column.limit === "number" &&
            columnTasks.length >= column.limit

          return (
            <div
              key={column.id}
              className={cn(
                "border-border flex w-[300px] flex-none flex-col rounded-sm border bg-black/60 backdrop-blur-sm",
                "hud-corner-tl hud-corner-tr hud-corner-bl hud-corner-br"
              )}
            >
              <div className="border-border border-b px-4 py-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-foreground font-mono text-sm font-semibold tracking-widest uppercase">
                      {column.title}
                    </p>
                    {column.description && (
                      <p className="text-muted-foreground mt-1 font-sans text-[11px] tracking-wider uppercase">
                        {column.description}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <HudBadge
                      variant="hud"
                      className="border-transparent bg-black/70 px-2 py-0 font-mono text-[10px]"
                    >
                      {columnTasks.length}
                      {typeof column.limit === "number" && (
                        <span className="opacity-70">/{column.limit}</span>
                      )}
                    </HudBadge>
                    {column.actions}
                  </div>
                </div>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
                {columnTasks.length === 0 ? (
                  <div className="border-border/60 text-muted-foreground rounded-sm border border-dashed bg-black/40 p-4 text-center text-[11px] tracking-widest uppercase">
                    {column.emptyState || "No tasks here yet."}
                  </div>
                ) : (
                  columnTasks.map((task) => {
                    if (renderTask) {
                      return (
                        <React.Fragment key={task.id}>
                          {renderTask(task)}
                        </React.Fragment>
                      )
                    }

                    const due = formatDueDate(task.dueDate)
                    const updated = formatDueDate(task.updatedAt)

                    return (
                      <article
                        key={task.id}
                        onClick={
                          onTaskClick ? () => onTaskClick(task) : undefined
                        }
                        onKeyDown={
                          onTaskClick
                            ? (event) => {
                                if (
                                  event.key === "Enter" ||
                                  event.key === " "
                                ) {
                                  event.preventDefault()
                                  onTaskClick(task)
                                }
                              }
                            : undefined
                        }
                        tabIndex={onTaskClick ? 0 : undefined}
                        className={cn(
                          "group border-border/60 hover:border-border focus-visible:ring-ring/50 space-y-3 border bg-black/60 p-4 transition-colors hover:bg-black/75 focus-visible:ring-2 focus-visible:outline-none",
                          "hud-corner-tl hud-corner-tr hud-corner-bl hud-corner-br",
                          onTaskClick && "cursor-pointer"
                        )}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h4 className="text-foreground font-mono text-sm font-semibold tracking-widest uppercase">
                              {task.title}
                            </h4>
                            {task.description && (
                              <p className="text-muted-foreground mt-1 font-sans text-[11px] tracking-wider uppercase">
                                {task.description}
                              </p>
                            )}
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            {task.priority && (
                              <span
                                className={cn(
                                  "inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-[10px] tracking-widest uppercase",
                                  priorityAccent[task.priority]
                                )}
                              >
                                {task.priority}
                                {task.priority === "critical" && (
                                  <AlertTriangle className="h-3 w-3" />
                                )}
                              </span>
                            )}
                            {task.actions}
                          </div>
                        </div>

                        {task.tags && task.tags.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2">
                            {task.tags.map((tag, index) => (
                              <HudBadge
                                key={`${task.id}-tag-${index}`}
                                variant={
                                  tag.variant as VariantProps<
                                    typeof HudBadge
                                  >["variant"]
                                }
                              >
                                {tag.label}
                              </HudBadge>
                            ))}
                          </div>
                        )}

                        {typeof task.progress === "number" && (
                          <HudProgress
                            value={task.progress}
                            showValue
                            className="border-border/40"
                          />
                        )}

                        {task.meta && (
                          <div className="text-muted-foreground text-[11px]">
                            {task.meta}
                          </div>
                        )}

                        {task.data && (
                          <div className="border-border/40 text-muted-foreground rounded-sm border bg-black/50 p-3 text-[11px]">
                            {task.data}
                          </div>
                        )}

                        <div
                          className={cn(
                            "text-muted-foreground/90 flex flex-wrap items-center gap-3 text-[11px]"
                          )}
                        >
                          {due && (
                            <span className="flex items-center gap-1 tracking-widest uppercase">
                              <CalendarDays className="h-3 w-3" />
                              {due}
                            </span>
                          )}
                          {updated && (
                            <span className="flex items-center gap-1 tracking-widest uppercase">
                              <Clock3 className="h-3 w-3" />
                              Updated {updated}
                            </span>
                          )}
                        </div>

                        {renderAssignees(task.assignees)}

                        {task.footer}
                      </article>
                    )
                  })
                )}
              </div>

              {(onAddTask || column.footer) && (
                <div className="border-border/60 border-t px-4 py-3">
                  <div className="flex items-center justify-between gap-2">
                    {column.footer}
                    {onAddTask && (
                      <button
                        type="button"
                        onClick={() => onAddTask(column.id)}
                        disabled={limitReached}
                        className={cn(
                          "border-border/60 inline-flex items-center gap-2 rounded-sm border px-2 py-1 font-mono text-[11px] tracking-widest uppercase transition",
                          "hover:border-border hover:bg-black/60 disabled:cursor-not-allowed disabled:opacity-40"
                        )}
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add Task
                      </button>
                    )}
                  </div>
                  {limitReached && (
                    <p className="mt-2 text-[10px] tracking-wider text-yellow-400/80 uppercase">
                      Limit reached
                    </p>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    )

    return (
      <div
        ref={ref}
        className={cn(
          "border-border bg-card hud-corner-tl hud-corner-tr hud-corner-bl hud-corner-br flex h-full flex-col border",
          className
        )}
        {...props}
      >
        <div className="border-border flex flex-wrap items-start justify-between gap-4 border-b bg-black/60 px-4 py-3">
          <div className="space-y-1">
            <h3 className="text-foreground font-mono text-sm font-semibold tracking-widest uppercase">
              {title}
            </h3>
            {description && (
              <p className="text-muted-foreground font-sans text-xs">
                {description}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {headerActions}
          </div>
        </div>

        {columns.length === 0 ? (
          <div className="text-muted-foreground flex flex-1 items-center justify-center px-6 py-12 text-center text-[11px] tracking-[0.35em] uppercase">
            {emptyBoardState || "Configure columns to start planning."}
          </div>
        ) : (
          <HudScrollArea className={cn("flex-1 bg-black/40", dense && "py-2")}>
            {content}
          </HudScrollArea>
        )}
      </div>
    )
  }
)
HudTaskBoard.displayName = "HudTaskBoard"

export { HudTaskBoard }
