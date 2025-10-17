"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { HudBadge } from "./hud-badge"

export interface HudCompareBadge {
  label: string
  variant?: "default" | "secondary" | "outline" | "destructive" | "success" | "warning" | "hud"
}

export interface HudCompareMetric {
  id: string
  label: string
  left: React.ReactNode
  right: React.ReactNode
  emphasis?: "left" | "right" | "balanced"
  hint?: string
}

export interface HudCompareSide {
  title: string
  subtitle?: string
  value?: React.ReactNode
  description?: string
  badges?: HudCompareBadge[]
  meta?: React.ReactNode
  content?: React.ReactNode
}

export interface HudComparePanelProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  left: HudCompareSide
  right: HudCompareSide
  metrics?: HudCompareMetric[]
  accent?: React.ReactNode
  footer?: React.ReactNode
  mode?: "horizontal" | "vertical"
  dividerLabel?: string
}

const HudComparePanel = React.forwardRef<HTMLDivElement, HudComparePanelProps>(
  (
    { className, title, description, left, right, metrics, accent, footer, mode = "horizontal", dividerLabel, ...props },
    ref,
  ) => {
    const isVertical = mode === "vertical"

    return (
      <div
        ref={ref}
        className={cn(
          "border border-border bg-card hud-corner-tl hud-corner-tr hud-corner-bl hud-corner-br",
          "shadow-[0_0_40px_rgba(0,0,0,0.45)]",
          className,
        )}
        {...props}
      >
        {(title || description || accent) && (
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-5 py-4 bg-black/60">
            <div className="space-y-1">
              {title && <h3 className="text-sm font-brut-bold uppercase tracking-[-0.03em] text-foreground">{title}</h3>}
              {description && (
                <p className="text-xs font-mono uppercase tracking-[-0.03em] text-muted-foreground">{description}</p>
              )}
            </div>
            {accent}
          </div>
        )}

        <div
          className={cn(
            "flex flex-col lg:grid",
            isVertical ? "lg:grid-cols-1" : "lg:grid-cols-2",
            "relative overflow-hidden",
          )}
        >
          <SideBlock side={left} align="left" />

          <Divider isVertical={isVertical} label={dividerLabel} />

          <SideBlock side={right} align="right" />
        </div>

        {metrics && metrics.length > 0 && (
          <div className="border-t border-border/70 px-5 py-4 shadow-[0_0_20px_rgba(0,0,0,0.45)]">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {metrics.map((metric) => (
                <article
                  key={metric.id}
                  className={cn(
                    "rounded-sm border border-border/60 bg-black/40 p-4 transition-colors shadow-[0_0_20px_rgba(0,0,0,0.45)]",
                    metric.emphasis === "left" && "shadow-[inset_0_0_20px_rgba(255,255,255,0.05)]",
                    metric.emphasis === "right" && "shadow-[0_0_20px_rgba(255,255,255,0.07)]",
                  )}
                >
                  <header className="mb-3 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-[-0.03em] text-muted-foreground">
                      {metric.label}
                    </span>
                    {metric.hint && (
                      <HudBadge variant="hud" className="border-transparent bg-black/70 px-2 py-0 text-[10px] font-mono">
                        {metric.hint}
                      </HudBadge>
                    )}
                  </header>
                  <div className="grid grid-cols-2 gap-3 text-sm font-mono uppercase tracking-[-0.03em] text-foreground">
                    <span className="text-xs font-mono uppercase tracking-[-0.03em] text-muted-foreground">Left</span>
                    <span className="text-xs font-mono uppercase tracking-[-0.03em] text-muted-foreground text-right">Right</span>
                    <span className="text-sm font-mono uppercase tracking-[-0.03em]">{metric.left}</span>
                    <span className="text-sm font-mono uppercase tracking-[-0.03em] text-right">{metric.right}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {footer && (
          <footer className="border-t border-border bg-black/60 px-5 py-3 text-xs font-mono uppercase tracking-[-0.03em] text-muted-foreground">
            {footer}
          </footer>
        )}
      </div>
    )
  },
)
HudComparePanel.displayName = "HudComparePanel"

interface SideBlockProps {
  side: HudCompareSide
  align: "left" | "right"
}

const SideBlock = ({ side, align }: SideBlockProps) => {
  return (
    <section
      className={cn(
        "relative flex flex-col gap-4 px-5 py-6",
        align === "left" ? "border-b border-border/60 lg:border-b-0 lg:border-r" : "",
        align === "right" ? "lg:pl-6" : "lg:pr-6",
      )}
    >
      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <h4 className="text-sm font-mono uppercase tracking-[-0.03em] text-foreground">{side.title}</h4>
          {side.badges?.length ? (
            <div className="flex flex-wrap items-center gap-2">
              {side.badges.map((badge, index) => (
                <HudBadge key={`${side.title}-badge-${index}`} variant={badge.variant ?? "hud"}>
                  {badge.label}
                </HudBadge>
              ))}
            </div>
          ) : null}
        </div>
        {side.subtitle && (
          <p className="text-xs font-mono uppercase tracking-[-0.03em] text-muted-foreground">{side.subtitle}</p>
        )}
        {side.value && (
          <div className="text-3xl font-mono font-semibold uppercase tracking-[-0.03em] text-foreground drop-shadow-[0_0_20px_rgba(255,255,255,0.15)]">
            {side.value}
          </div>
        )}
        {side.description && (
          <p className="text-xs font-mono uppercase tracking-[-0.03em] text-muted-foreground/90">{side.description}</p>
        )}
      </header>

      {side.content && (
        <div className="rounded-sm border border-border/50 bg-black/40 p-4 text-sm text-foreground shadow-[inset_0_0_20px_rgba(255,255,255,0.04)]">
          {side.content}
        </div>
      )}

      {side.meta && (
        <div className="rounded-sm border border-border/40 bg-black/30 p-3 text-[11px] font-mono uppercase tracking-[-0.03em] text-muted-foreground">
          {side.meta}
        </div>
      )}
    </section>
  )
}

interface DividerProps {
  isVertical: boolean
  label?: string
}

const Divider = ({ isVertical, label }: DividerProps) => {
  if (isVertical) {
    return null
  }

  return (
    <div className="pointer-events-none absolute left-1/2 top-0 flex h-full w-px -translate-x-1/2 items-center justify-center">
      <div className="h-full w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
      {label && (
        <span className="absolute -left-[2.5rem] top-1/2 -translate-y-1/2 rotate-90 rounded-sm border border-border bg-black/80 px-2 py-1 text-[10px] font-mono uppercase tracking-[-0.03em] text-muted-foreground">
          {label}
        </span>
      )}
    </div>
  )
}

export { HudComparePanel }
