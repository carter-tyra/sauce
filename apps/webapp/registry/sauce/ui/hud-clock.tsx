"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface HudClockProps extends React.HTMLAttributes<HTMLDivElement> {
  timezone?: string
  showSeconds?: boolean
  twelveHour?: boolean
  label?: string
  glow?: boolean
}

const HudClock = React.forwardRef<HTMLDivElement, HudClockProps>(
  (
    {
      className,
      timezone = "UTC",
      showSeconds = true,
      twelveHour = false,
      label = "System Time",
      glow = false,
      ...props
    },
    ref,
  ) => {
    const [now, setNow] = React.useState(() => new Date())

    React.useEffect(() => {
      const update = () => setNow(new Date())
      const interval = window.setInterval(update, 1000)
      return () => window.clearInterval(interval)
    }, [timezone])

    const timeFormatter = React.useMemo(
      () =>
        new Intl.DateTimeFormat("en-US", {
          timeZone: timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: showSeconds ? "2-digit" : undefined,
          hour12: twelveHour,
        }),
      [timezone, showSeconds, twelveHour],
    )

    const dateFormatter = React.useMemo(
      () =>
        new Intl.DateTimeFormat("en-US", {
          timeZone: timezone,
          year: "numeric",
          month: "short",
          day: "2-digit",
        }),
      [timezone],
    )

    const timeString = timeFormatter.format(now)
    const dateString = dateFormatter.format(now)

    return (
      <div
        ref={ref}
        className={cn(
          "relative flex flex-col gap-3 border border-hud-border bg-hud-bg p-4 font-mono text-xs uppercase tracking-[0.3em]",
          "hud-corner-tl hud-corner-tr hud-corner-bl hud-corner-br",
          glow && "shadow-[0_0_20px_rgba(255,255,255,0.15)]",
          className,
        )}
        {...props}
      >
        <div className="flex items-center justify-between text-[10px] text-white/50">
          <span>{label}</span>
          <span>{timezone}</span>
        </div>
        <div className="flex items-end gap-3">
          <span className="text-2xl font-semibold leading-none tracking-tight text-white">
            {timeString}
          </span>
          <span className="text-[11px] text-white/40">{dateString}</span>
        </div>
      </div>
    )
  },
)
HudClock.displayName = "HudClock"

export { HudClock }
