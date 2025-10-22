"use client"

import * as React from "react"
import { VariantProps } from "class-variance-authority"
import { Search } from "lucide-react"

import { cn } from "@/lib/utils"

import { HudBadge } from "./hud-badge"
import { HudScrollArea } from "./hud-scroll-area"
import { HudSwitch } from "./hud-switch"

export type LogLevel = "trace" | "debug" | "info" | "warn" | "error" | "fatal"

export interface HudLogTag {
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

export interface HudLogEntry {
  id?: string
  timestamp?: string | Date
  level?: LogLevel
  message: React.ReactNode
  source?: string
  context?: React.ReactNode
  tags?: HudLogTag[]
  meta?: React.ReactNode
  data?: Record<string, unknown> | React.ReactNode
}

export interface HudLogViewerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  entries: HudLogEntry[]
  levels?: LogLevel[]
  defaultVisibleLevels?: LogLevel[]
  visibleLevels?: LogLevel[]
  onVisibleLevelsChange?: (levels: LogLevel[]) => void
  defaultAutoScroll?: boolean
  autoScroll?: boolean
  onAutoScrollChange?: (enabled: boolean) => void
  searchPlaceholder?: string
  searchValue?: string
  onSearchChange?: (value: string) => void
  headerActions?: React.ReactNode
  actions?: React.ReactNode
  emptyState?: React.ReactNode
  height?: number | string
  renderEntry?: (entry: HudLogEntry, index: number) => React.ReactNode
  footer?: React.ReactNode
}

const DEFAULT_LEVELS: LogLevel[] = [
  "fatal",
  "error",
  "warn",
  "info",
  "debug",
  "trace",
]

const levelAccent: Record<LogLevel, string> = {
  trace: "text-slate-400 border-slate-600/60",
  debug: "text-slate-300 border-slate-500/60",
  info: "text-blue-300 border-blue-500/60",
  warn: "text-yellow-300 border-yellow-500/70",
  error: "text-red-300 border-red-500/70",
  fatal: "text-red-200 border-red-400/80 shadow-[0_0_12px_rgba(255,0,0,0.25)]",
}

const levelShortLabel: Record<LogLevel, string> = {
  trace: "TRC",
  debug: "DBG",
  info: "INF",
  warn: "WRN",
  error: "ERR",
  fatal: "FTL",
}

const relativeTimeFormatter = new Intl.RelativeTimeFormat(undefined, {
  numeric: "auto",
})
const absoluteTimeFormatter = new Intl.DateTimeFormat(undefined, {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  year: "numeric",
  month: "short",
  day: "numeric",
})

const formatTimestamp = (timestamp?: string | Date) => {
  if (!timestamp) return "--:--:--"

  const date = typeof timestamp === "string" ? new Date(timestamp) : timestamp
  if (Number.isNaN(date.getTime()))
    return typeof timestamp === "string" ? timestamp : "--:--:--"

  const diffMs = date.getTime() - Date.now()
  const diffMinutes = diffMs / (1000 * 60)
  const diffHours = diffMs / (1000 * 60 * 60)

  if (Math.abs(diffMinutes) < 1) return "Just now"
  if (Math.abs(diffHours) < 24)
    return relativeTimeFormatter.format(Math.round(diffMinutes), "minute")

  return absoluteTimeFormatter.format(date)
}

const getEntryKey = (entry: HudLogEntry, index: number) =>
  entry.id ?? `${entry.timestamp ?? "ts"}-${index}`

function useControllableBoolean({
  value,
  defaultValue,
  onChange,
}: {
  value: boolean | undefined
  defaultValue: boolean
  onChange?: (value: boolean) => void
}) {
  const [internal, setInternal] = React.useState(defaultValue)

  const isControlled = typeof value === "boolean"
  const current = isControlled ? value : internal

  const setValue = React.useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setInternal(next)
      }
      onChange?.(next)
    },
    [isControlled, onChange]
  )

  return [current, setValue] as const
}

function useControllableArray<T>({
  value,
  defaultValue,
  onChange,
}: {
  value: T[] | undefined
  defaultValue: T[]
  onChange?: (value: T[]) => void
}) {
  const [internal, setInternal] = React.useState(defaultValue)

  const isControlled = Array.isArray(value)
  const current = isControlled ? (value as T[]) : internal

  const setValue = React.useCallback(
    (next: T[]) => {
      if (!isControlled) {
        setInternal(next)
      }
      onChange?.(next)
    },
    [isControlled, onChange]
  )

  return [current, setValue] as const
}

const HudLogViewer = React.forwardRef<HTMLDivElement, HudLogViewerProps>(
  (
    {
      className,
      title = "Log Viewer",
      description,
      entries,
      levels = DEFAULT_LEVELS,
      defaultVisibleLevels,
      visibleLevels,
      onVisibleLevelsChange,
      defaultAutoScroll = true,
      autoScroll,
      onAutoScrollChange,
      searchPlaceholder = "Search logs…",
      searchValue,
      onSearchChange,
      headerActions,
      actions,
      emptyState,
      height = 420,
      renderEntry,
      footer,
      ...props
    },
    ref
  ) => {
    const [localSearch, setLocalSearch] = React.useState(searchValue ?? "")

    React.useEffect(() => {
      if (typeof searchValue === "string" && searchValue !== localSearch) {
        setLocalSearch(searchValue)
      }
    }, [searchValue])

    const [selectedLevels, setSelectedLevels] = useControllableArray<LogLevel>({
      value: visibleLevels,
      defaultValue: defaultVisibleLevels ?? levels,
      onChange: onVisibleLevelsChange,
    })

    const [autoScrollEnabled, setAutoScrollEnabled] = useControllableBoolean({
      value: autoScroll,
      defaultValue: defaultAutoScroll,
      onChange: onAutoScrollChange,
    })

    const scrollAreaRef = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
      if (!autoScrollEnabled) return
      const viewport = scrollAreaRef.current
      if (!viewport) return

      viewport.scrollTo({
        top: viewport.scrollHeight,
        behavior: "smooth",
      })
    }, [entries, autoScrollEnabled])

    const toggleLevel = (level: LogLevel) => {
      const isActive = selectedLevels.includes(level)
      const next = isActive
        ? selectedLevels.filter((item) => item !== level)
        : [...selectedLevels, level]
      setSelectedLevels(next.length > 0 ? next : [level])
    }

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value
      if (searchValue === undefined) {
        setLocalSearch(value)
      }
      onSearchChange?.(value)
    }

    const normalizedQuery = (searchValue ?? localSearch).trim().toLowerCase()

    const filteredEntries = entries.filter((entry) => {
      if (
        entry.level &&
        selectedLevels.length > 0 &&
        !selectedLevels.includes(entry.level)
      ) {
        return false
      }

      if (!normalizedQuery) return true

      const haystack = [
        entry.message,
        entry.source,
        entry.context,
        entry.tags?.map((tag) => tag.label).join(" "),
        typeof entry.data === "object" && entry.data
          ? JSON.stringify(entry.data, (_key, value) => {
              if (typeof value === "string") return value.toLowerCase()
              return value
            })
          : undefined,
      ]
        .flatMap((item) => (item === undefined || item === null ? [] : item))
        .join(" ")
        .toLowerCase()

      return haystack.includes(normalizedQuery)
    })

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

        <div className="border-border/60 flex flex-col gap-3 border-b bg-black/40 px-4 py-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {levels.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => toggleLevel(level)}
                className={cn(
                  "hud-corner-tl hud-corner-tr hud-corner-bl hud-corner-br flex items-center gap-2 rounded-sm border px-3 py-1 font-mono text-[11px] tracking-widest uppercase transition",
                  selectedLevels.includes(level)
                    ? cn(
                        levelAccent[level],
                        "border-white/40 bg-white/10 text-white shadow-[0_0_18px_rgba(255,255,255,0.08)]"
                      )
                    : "text-muted-foreground hover:text-foreground border-transparent bg-black/60 hover:border-white/30"
                )}
              >
                <span>{levelShortLabel[level]}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="relative flex items-center">
              <Search className="text-muted-foreground/70 absolute left-3 h-3.5 w-3.5" />
              <input
                className={cn(
                  "border-border text-foreground h-9 w-60 border bg-black/50 pr-3 pl-9 font-mono text-xs tracking-widest uppercase",
                  "placeholder:text-muted-foreground focus-visible:border-white/40 focus-visible:ring-1 focus-visible:ring-white/40 focus-visible:outline-none",
                  "hud-corner-tl hud-corner-tr hud-corner-bl hud-corner-br"
                )}
                placeholder={searchPlaceholder}
                value={searchValue ?? localSearch}
                onChange={handleSearchChange}
              />
            </label>
            <HudSwitch
              aria-label="Auto scroll"
              checked={autoScrollEnabled}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                setAutoScrollEnabled(event.target.checked)
              }
            />
            {actions}
          </div>
        </div>

        <HudScrollArea
          ref={scrollAreaRef}
          className="flex-1 bg-black/40 font-mono text-xs"
          maxHeight={height}
        >
          <ul className="divide-border/50 divide-y">
            {filteredEntries.length === 0 ? (
              <li className="text-muted-foreground px-6 py-12 text-center text-[11px] tracking-[0.4em] uppercase">
                {emptyState || "No log entries."}
              </li>
            ) : (
              filteredEntries.map((entry, index) => {
                if (renderEntry) {
                  return (
                    <React.Fragment key={getEntryKey(entry, index)}>
                      {renderEntry(entry, index)}
                    </React.Fragment>
                  )
                }

                const level = entry.level ?? "info"
                const timestampLabel = formatTimestamp(entry.timestamp)

                return (
                  <li key={getEntryKey(entry, index)} className="px-5 py-3">
                    <div className="grid gap-3 md:grid-cols-[auto_auto_1fr] md:items-start">
                      <div className="text-muted-foreground flex items-center gap-2 text-[11px] tracking-widest uppercase">
                        <span>{timestampLabel}</span>
                        {entry.source && (
                          <span className="text-muted-foreground/70 hidden md:inline">
                            {entry.source}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "inline-flex min-w-[3.5rem] items-center justify-center rounded-sm border px-2 py-1 text-[11px] font-semibold tracking-widest uppercase",
                            levelAccent[level]
                          )}
                        >
                          {levelShortLabel[level]}
                        </span>
                        {entry.tags?.map((tag, tagIndex) => (
                          <HudBadge
                            key={`${getEntryKey(entry, index)}-tag-${tagIndex}`}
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
                      <div className="text-foreground space-y-2 text-xs md:pl-2">
                        <div className="text-foreground text-[12px] tracking-wide break-words whitespace-pre-line uppercase">
                          {entry.message}
                        </div>
                        {entry.context && (
                          <div className="text-muted-foreground text-[11px] tracking-wider uppercase">
                            {entry.context}
                          </div>
                        )}
                        {entry.meta && (
                          <div className="text-muted-foreground text-[11px]">
                            {entry.meta}
                          </div>
                        )}
                        {entry.data && (
                          <pre className="border-border/60 text-muted-foreground max-h-40 overflow-auto rounded-sm border bg-black/60 p-3 text-[11px] leading-relaxed">
                            {typeof entry.data === "object" &&
                            !React.isValidElement(entry.data)
                              ? JSON.stringify(entry.data, null, 2)
                              : entry.data}
                          </pre>
                        )}
                      </div>
                    </div>
                  </li>
                )
              })
            )}
          </ul>
        </HudScrollArea>

        {footer && (
          <div className="border-border text-muted-foreground border-t bg-black/60 px-4 py-3 text-xs">
            {footer}
          </div>
        )}
      </div>
    )
  }
)
HudLogViewer.displayName = "HudLogViewer"

export { HudLogViewer }
