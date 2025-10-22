"use client"

import * as React from "react"
import { VariantProps } from "class-variance-authority"
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  Clock3,
  Dot,
  Info,
  Pin,
  X,
  XCircle,
} from "lucide-react"

import { cn } from "@/lib/utils"

import { HudBadge } from "./hud-badge"
import { HudScrollArea } from "./hud-scroll-area"

type NotificationVariant = "default" | "info" | "success" | "warning" | "error"

export interface HudNotificationCenterTag {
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

export interface HudNotificationCenterItem {
  id: string
  title: string
  description?: string
  variant?: NotificationVariant
  timestamp?: string | Date
  unread?: boolean
  pinned?: boolean
  icon?: React.ReactNode
  tags?: HudNotificationCenterTag[]
  metadata?: React.ReactNode
  actions?: React.ReactNode
  data?: Record<string, unknown>
}

export interface HudNotificationCenterFilter {
  id: string
  label: string
  description?: string
  predicate?: (notification: HudNotificationCenterItem) => boolean
}

export interface HudNotificationCenterProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  notifications: HudNotificationCenterItem[]
  filters?: HudNotificationCenterFilter[]
  defaultFilterId?: string
  onFilterChange?: (filterId: string) => void
  onItemClick?: (notification: HudNotificationCenterItem) => void
  onDismiss?: (notificationId: string) => void
  headerActions?: React.ReactNode
  emptyState?: React.ReactNode
  maxHeight?: number | string
  renderTimestamp?: (notification: HudNotificationCenterItem) => React.ReactNode
  stickyFilters?: boolean
}

const variantAccent: Record<NotificationVariant, string> = {
  default: "border-white/10",
  info: "border-blue-500/40",
  success: "border-green-500/40",
  warning: "border-yellow-500/40",
  error: "border-red-500/40",
}

const variantIconColors: Record<NotificationVariant, string> = {
  default: "text-foreground",
  info: "text-blue-300",
  success: "text-green-300",
  warning: "text-yellow-300",
  error: "text-red-300",
}

const variantIcons: Record<NotificationVariant, React.ReactElement> = {
  default: <Bell className="h-4 w-4" />,
  info: <Info className="h-4 w-4" />,
  success: <CheckCircle2 className="h-4 w-4" />,
  warning: <AlertTriangle className="h-4 w-4" />,
  error: <XCircle className="h-4 w-4" />,
}

const fallbackFilters: HudNotificationCenterFilter[] = [
  { id: "all", label: "All" },
  {
    id: "unread",
    label: "Unread",
    predicate: (notification) => Boolean(notification.unread),
  },
  {
    id: "pinned",
    label: "Pinned",
    predicate: (notification) => Boolean(notification.pinned),
  },
]

const relativeTimeFormatter = new Intl.RelativeTimeFormat(undefined, {
  numeric: "auto",
})
const absoluteTimeFormatter = new Intl.DateTimeFormat(undefined, {
  hour: "2-digit",
  minute: "2-digit",
  year: "numeric",
  month: "short",
  day: "numeric",
})

const getTimestampLabel = (timestamp?: string | Date) => {
  if (!timestamp) return null

  const date = typeof timestamp === "string" ? new Date(timestamp) : timestamp
  if (Number.isNaN(date.getTime())) {
    return typeof timestamp === "string" ? timestamp : null
  }

  const diffMs = date.getTime() - Date.now()
  const diffMinutes = Math.round(diffMs / (1000 * 60))
  const diffHours = Math.round(diffMs / (1000 * 60 * 60))
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24))

  if (Math.abs(diffMinutes) < 1) return "Just now"
  if (Math.abs(diffMinutes) < 60)
    return relativeTimeFormatter.format(diffMinutes, "minute")
  if (Math.abs(diffHours) < 24)
    return relativeTimeFormatter.format(diffHours, "hour")
  if (Math.abs(diffDays) < 7)
    return relativeTimeFormatter.format(diffDays, "day")

  return absoluteTimeFormatter.format(date)
}

const getFilterMatches = (
  notifications: HudNotificationCenterItem[],
  filter: HudNotificationCenterFilter
): HudNotificationCenterItem[] => {
  if (!filter.predicate) return notifications
  return notifications.filter((notification) => {
    try {
      return filter.predicate?.(notification)
    } catch (error) {
      console.error(
        "HudNotificationCenter filter predicate threw an error:",
        error
      )
      return false
    }
  })
}

const HudNotificationCenter = React.forwardRef<
  HTMLDivElement,
  HudNotificationCenterProps
>(
  (
    {
      className,
      title = "Notification Center",
      description,
      notifications,
      filters,
      defaultFilterId,
      onFilterChange,
      onItemClick,
      onDismiss,
      headerActions,
      emptyState,
      maxHeight,
      renderTimestamp,
      stickyFilters = true,
      ...props
    },
    ref
  ) => {
    const availableFilters = filters?.length ? filters : fallbackFilters
    const initialFilterId =
      defaultFilterId &&
      availableFilters.some((filter) => filter.id === defaultFilterId)
        ? defaultFilterId
        : availableFilters[0]?.id

    const [activeFilter, setActiveFilter] = React.useState<string | undefined>(
      initialFilterId
    )

    React.useEffect(() => {
      if (!availableFilters.length) {
        setActiveFilter(undefined)
        return
      }

      if (
        activeFilter &&
        availableFilters.some((filter) => filter.id === activeFilter)
      )
        return

      setActiveFilter(availableFilters[0]?.id)
    }, [availableFilters, activeFilter])

    const filteredNotifications = React.useMemo(() => {
      if (!activeFilter) return notifications
      const selectedFilter = availableFilters.find(
        (filter) => filter.id === activeFilter
      )
      if (!selectedFilter) return notifications
      return getFilterMatches(notifications, selectedFilter)
    }, [notifications, availableFilters, activeFilter])

    const handleFilterChange = (filterId: string) => {
      setActiveFilter(filterId)
      onFilterChange?.(filterId)
    }

    const renderFilterControls = () => {
      if (!availableFilters.length) return null

      return (
        <div
          className={cn(
            "border-border/60 bg-muted/10 flex flex-wrap items-center gap-2 border-b px-4 py-3",
            stickyFilters && "sticky top-0 z-10 backdrop-blur-sm"
          )}
        >
          {availableFilters.map((filter) => {
            const matches = getFilterMatches(notifications, filter)
            const isActive = filter.id === activeFilter

            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => handleFilterChange(filter.id)}
                className={cn(
                  "hud-corner-tl hud-corner-tr hud-corner-bl hud-corner-br relative flex items-center gap-2 rounded-sm border px-3 py-1 font-mono text-[11px] tracking-widest uppercase transition-all",
                  "text-muted-foreground hover:text-foreground border-transparent bg-black/40 hover:border-white/30",
                  isActive &&
                    "text-foreground border-white/40 bg-white/10 shadow-[0_0_20px_rgba(255,255,255,0.08)]"
                )}
              >
                <span>{filter.label}</span>
                <HudBadge
                  variant="hud"
                  className="border-transparent bg-black/70 px-1.5 py-0 text-[10px] font-normal"
                >
                  {matches.length}
                </HudBadge>
              </button>
            )
          })}
        </div>
      )
    }

    return (
      <div
        ref={ref}
        className={cn(
          "border-border bg-card hud-corner-tl hud-corner-tr hud-corner-bl hud-corner-br flex flex-col border",
          maxHeight ? "" : "h-full",
          className
        )}
        style={maxHeight ? { maxHeight } : undefined}
        {...props}
      >
        <div className="border-border flex items-start justify-between gap-3 border-b bg-black/60 px-4 py-3">
          <div className="space-y-1">
            <h3 className="text-foreground font-mono text-sm font-semibold tracking-widest uppercase">
              {title}
            </h3>
            {description && (
              <p className="text-muted-foreground font-mono text-xs">
                {description}
              </p>
            )}
          </div>
          {headerActions}
        </div>

        {renderFilterControls()}

        <HudScrollArea className="flex-1">
          <ul className="divide-border/60 divide-y">
            {filteredNotifications.length === 0 ? (
              <li className="text-muted-foreground px-6 py-12 text-center font-mono text-xs tracking-widest uppercase">
                {emptyState || "No notifications in this view."}
              </li>
            ) : (
              filteredNotifications.map((notification) => {
                const variant = notification.variant || "default"
                const icon =
                  notification.icon ||
                  React.cloneElement(
                    variantIcons[variant] as React.ReactElement<{
                      className?: string
                    }>,
                    {
                      className: cn("size-4"),
                    }
                  )
                const timestampLabel =
                  renderTimestamp?.(notification) ??
                  getTimestampLabel(notification.timestamp ?? undefined)

                return (
                  <li key={notification.id} className="relative">
                    <div
                      role={onItemClick ? "button" : undefined}
                      tabIndex={onItemClick ? 0 : undefined}
                      onClick={
                        onItemClick
                          ? () => onItemClick(notification)
                          : undefined
                      }
                      onKeyDown={
                        onItemClick
                          ? (event) => {
                              if (event.key === "Enter" || event.key === " ") {
                                event.preventDefault()
                                onItemClick(notification)
                              }
                            }
                          : undefined
                      }
                      className={cn(
                        "group relative flex gap-4 px-5 py-4 transition-colors",
                        "focus-visible:ring-ring/50 bg-black/40 hover:bg-black/55 focus-visible:ring-2 focus-visible:outline-none",
                        "border-l-2",
                        variantAccent[variant],
                        notification.unread && "bg-black/60",
                        onItemClick && "cursor-pointer"
                      )}
                    >
                      <span
                        className={cn(
                          "absolute inset-y-0 left-0 w-[3px] rounded-full bg-white/40 transition-opacity",
                          "group-hover:bg-white/70",
                          variant === "info" &&
                            "bg-blue-400/70 group-hover:bg-blue-400",
                          variant === "success" &&
                            "bg-green-400/70 group-hover:bg-green-400",
                          variant === "warning" &&
                            "bg-yellow-400/70 group-hover:bg-yellow-400",
                          variant === "error" &&
                            "bg-red-400/70 group-hover:bg-red-400",
                          !notification.pinned &&
                            "opacity-50 group-hover:opacity-80",
                          notification.pinned &&
                            "opacity-100 group-hover:opacity-100"
                        )}
                      />
                      <div
                        className={cn(
                          "mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-sm border border-white/15 bg-black/60",
                          variantIconColors[variant]
                        )}
                      >
                        {icon}
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <p className="text-foreground font-mono text-sm font-semibold tracking-widest uppercase">
                                {notification.title}
                              </p>
                              {notification.unread && (
                                <span className="flex items-center gap-1 text-[10px] tracking-widest text-white/70 uppercase">
                                  <Dot className="h-3 w-3 fill-current" />
                                  Unread
                                </span>
                              )}
                              {notification.pinned && (
                                <span className="flex items-center gap-1 text-[10px] tracking-widest text-white/70 uppercase">
                                  <Pin className="h-3 w-3" />
                                  Pinned
                                </span>
                              )}
                            </div>
                            {notification.metadata && (
                              <div className="text-muted-foreground font-mono text-[10px] tracking-widest uppercase">
                                {notification.metadata}
                              </div>
                            )}
                          </div>
                          {(timestampLabel || onDismiss) && (
                            <div className="flex items-center gap-2">
                              {timestampLabel && (
                                <span className="text-muted-foreground flex items-center gap-1 font-mono text-[11px] tracking-widest uppercase">
                                  <Clock3 className="h-3 w-3" />
                                  {timestampLabel}
                                </span>
                              )}
                              {onDismiss && (
                                <button
                                  type="button"
                                  onClick={(event) => {
                                    event.stopPropagation()
                                    onDismiss(notification.id)
                                  }}
                                  className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 rounded-sm border border-transparent p-1 transition hover:border-white/20 focus-visible:ring-2 focus-visible:outline-none"
                                  aria-label={`Dismiss ${notification.title}`}
                                >
                                  <X className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                        {notification.description && (
                          <p className="text-muted-foreground/90 font-mono text-xs tracking-tight">
                            {notification.description}
                          </p>
                        )}
                        {notification.tags && notification.tags.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2">
                            {notification.tags.map((tag, index) => (
                              <HudBadge
                                key={`${notification.id}-tag-${index}`}
                                variant={
                                  (tag.variant as VariantProps<
                                    typeof HudBadge
                                  >["variant"]) ?? "hud"
                                }
                              >
                                {tag.label}
                              </HudBadge>
                            ))}
                          </div>
                        )}
                        {notification.actions && (
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            {notification.actions}
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                )
              })
            )}
          </ul>
        </HudScrollArea>
      </div>
    )
  }
)
HudNotificationCenter.displayName = "HudNotificationCenter"

export { HudNotificationCenter }
