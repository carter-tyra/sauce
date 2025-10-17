"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface HudContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?:
    | "default"
    | "notched"
    | "damaged"
    | "circular"
    | "striped"
    | "panel"
    | "tabbed"
    | "angular"
    | "accent"
    | "window"
    | "folded"
    | "labeled"
  label?: string
  cornerSize?: "sm" | "md" | "lg"
  glowEffect?: boolean
}

const HudContainer = React.forwardRef<HTMLDivElement, HudContainerProps>(
  ({ className, variant = "default", label, cornerSize = "md", glowEffect = false, children, ...props }, ref) => {
    const cornerSizes = {
      sm: "8px",
      md: "10px",
      lg: "14px",
    }

    const size = cornerSizes[cornerSize]

    return (
      <div
        ref={ref}
        className={cn(
          "relative bg-card border border-border p-6 overflow-visible",
          glowEffect && "shadow-[0_0_20px_rgba(255,255,255,0.1)]",
          className,
        )}
        style={
          {
            "--corner-size": size,
          } as React.CSSProperties
        }
        {...props}
      >
        {/* Variant-specific decorations */}
        {variant === "default" && (
          <>
            <span className="absolute -top-[1px] -left-[1px] text-foreground pointer-events-none z-10">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 6 6" fill="none">
                <path d="M1 6L1 1L6 1" stroke="currentColor" strokeMiterlimit="10" />
              </svg>
            </span>
            <div className="absolute -top-[1px] -right-[1px] w-[var(--corner-size)] h-[var(--corner-size)] border-t-2 border-r-2 border-foreground pointer-events-none z-10" />
            <span className="absolute -bottom-[1px] -left-[1px] text-foreground pointer-events-none z-10">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 6 6" fill="none">
                <path d="M6.00049 5L1.00049 5L1.00049 -3.17905e-07" stroke="currentColor" strokeMiterlimit="10" />
              </svg>
            </span>
            <span className="absolute -bottom-[1px] -right-[1px] text-foreground pointer-events-none z-10">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 6 6" fill="none">
                <path d="M5 0L5 5L-9.93476e-08 5" stroke="currentColor" strokeMiterlimit="10" />
              </svg>
            </span>
            <span className="absolute top-2 right-2 text-foreground pointer-events-none z-10">
              <svg xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 3 3" fill="none">
                <path d="M0 0H3V3H0V0Z" fill="currentColor" />
              </svg>
            </span>
          </>
        )}

        {variant === "notched" && (
          <>
            <div className="absolute top-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)]">
              <div className="absolute top-0 left-0 w-full h-1 bg-foreground" />
              <div className="absolute top-0 left-0 w-1 h-full bg-foreground" />
              <div className="absolute top-0 right-0 w-1 h-2 bg-foreground" />
              <div className="absolute bottom-0 left-0 w-2 h-1 bg-foreground" />
            </div>
            <div className="absolute top-0 right-0 w-[var(--corner-size)] h-[var(--corner-size)]">
              <div className="absolute top-0 right-0 w-full h-1 bg-foreground" />
              <div className="absolute top-0 right-0 w-1 h-full bg-foreground" />
              <div className="absolute top-0 left-0 w-1 h-2 bg-foreground" />
              <div className="absolute bottom-0 right-0 w-2 h-1 bg-foreground" />
            </div>
            <div className="absolute bottom-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)]">
              <div className="absolute bottom-0 left-0 w-full h-1 bg-foreground" />
              <div className="absolute bottom-0 left-0 w-1 h-full bg-foreground" />
              <div className="absolute top-0 left-0 w-2 h-1 bg-foreground" />
              <div className="absolute bottom-0 right-0 w-1 h-2 bg-foreground" />
            </div>
            <div className="absolute bottom-0 right-0 w-[var(--corner-size)] h-[var(--corner-size)]">
              <div className="absolute bottom-0 right-0 w-full h-1 bg-foreground" />
              <div className="absolute bottom-0 right-0 w-1 h-full bg-foreground" />
              <div className="absolute top-0 right-0 w-1 h-2 bg-foreground" />
              <div className="absolute bottom-0 left-0 w-2 h-1 bg-foreground" />
            </div>
          </>
        )}

        {variant === "damaged" && (
          <>
            <svg className="absolute top-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)]" viewBox="0 0 20 20">
              <path
                d="M 0 2 L 2 0 L 18 0 L 20 2 L 20 4 L 18 4 L 18 2 L 2 2 L 2 18 L 4 18 L 4 20 L 2 20 L 0 18 Z"
                fill="currentColor"
                className="text-foreground"
              />
            </svg>
            <svg className="absolute top-0 right-0 w-[var(--corner-size)] h-[var(--corner-size)]" viewBox="0 0 20 20">
              <path
                d="M 20 2 L 18 0 L 2 0 L 0 2 L 0 4 L 2 4 L 2 2 L 18 2 L 18 18 L 16 18 L 16 20 L 18 20 L 20 18 Z"
                fill="currentColor"
                className="text-foreground"
              />
            </svg>
            <svg className="absolute bottom-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)]" viewBox="0 0 20 20">
              <path
                d="M 0 18 L 2 20 L 18 20 L 20 18 L 20 16 L 18 16 L 18 18 L 2 18 L 2 2 L 4 2 L 4 0 L 2 0 L 0 2 Z"
                fill="currentColor"
                className="text-foreground"
              />
            </svg>
            <svg
              className="absolute bottom-0 right-0 w-[var(--corner-size)] h-[var(--corner-size)]"
              viewBox="0 0 20 20"
            >
              <path
                d="M 20 18 L 18 20 L 2 20 L 0 18 L 0 16 L 2 16 L 2 18 L 18 18 L 18 2 L 16 2 L 16 0 L 18 0 L 20 2 Z"
                fill="currentColor"
                className="text-foreground"
              />
            </svg>
          </>
        )}

        {variant === "circular" && (
          <>
            <div className="absolute top-0 left-0 w-3 h-3 rounded-full border-2 border-foreground bg-background" />
            <div className="absolute top-0 right-0 w-3 h-3 rounded-full border-2 border-foreground bg-background" />
            <div className="absolute bottom-0 left-0 w-3 h-3 rounded-full border-2 border-foreground bg-background" />
            <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-foreground bg-background" />
            <div className="absolute top-0 left-[var(--corner-size)] right-[var(--corner-size)] h-px bg-foreground" />
            <div className="absolute bottom-0 left-[var(--corner-size)] right-[var(--corner-size)] h-px bg-foreground" />
            <div className="absolute left-0 top-[var(--corner-size)] bottom-[var(--corner-size)] w-px bg-foreground" />
            <div className="absolute right-0 top-[var(--corner-size)] bottom-[var(--corner-size)] w-px bg-foreground" />
          </>
        )}

        {variant === "striped" && (
          <>
            <div className="absolute top-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)]">
              <div
                className="absolute top-0 left-0 w-full h-full"
                style={{
                  background:
                    "repeating-linear-gradient(45deg, currentColor 0, currentColor 1px, transparent 1px, transparent 3px)",
                }}
              />
            </div>
            <div className="absolute top-0 right-0 w-[var(--corner-size)] h-[var(--corner-size)]">
              <div
                className="absolute top-0 right-0 w-full h-full"
                style={{
                  background:
                    "repeating-linear-gradient(-45deg, currentColor 0, currentColor 1px, transparent 1px, transparent 3px)",
                }}
              />
            </div>
            <div className="absolute bottom-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)]">
              <div
                className="absolute bottom-0 left-0 w-full h-full"
                style={{
                  background:
                    "repeating-linear-gradient(-45deg, currentColor 0, currentColor 1px, transparent 1px, transparent 3px)",
                }}
              />
            </div>
            <div className="absolute bottom-0 right-0 w-[var(--corner-size)] h-[var(--corner-size)]">
              <div
                className="absolute bottom-0 right-0 w-full h-full"
                style={{
                  background:
                    "repeating-linear-gradient(45deg, currentColor 0, currentColor 1px, transparent 1px, transparent 3px)",
                }}
              />
            </div>
            <div className="absolute top-0 left-[var(--corner-size)] right-[var(--corner-size)] h-px bg-foreground" />
            <div className="absolute bottom-0 left-[var(--corner-size)] right-[var(--corner-size)] h-px bg-foreground" />
            <div className="absolute left-0 top-[var(--corner-size)] bottom-[var(--corner-size)] w-px bg-foreground" />
            <div className="absolute right-0 top-[var(--corner-size)] bottom-[var(--corner-size)] w-px bg-foreground" />
          </>
        )}

        {variant === "panel" && (
          <>
            <div className="absolute top-0 left-0 right-0 h-6 border-b border-border bg-muted/30">
              <div className="absolute top-1 left-1 right-1 h-1 flex gap-1">
                <div className="w-8 h-full bg-foreground/20" />
                <div className="w-8 h-full bg-foreground/20" />
                <div className="w-8 h-full bg-foreground/20" />
              </div>
            </div>
            <div className="absolute top-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)] border-t-2 border-l-2 border-foreground" />
            <div className="absolute top-0 right-0 w-[var(--corner-size)] h-[var(--corner-size)] border-t-2 border-r-2 border-foreground" />
            <div className="absolute bottom-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)] border-b-2 border-l-2 border-foreground" />
            <div className="absolute bottom-0 right-0 w-[var(--corner-size)] h-[var(--corner-size)] border-b-2 border-r-2 border-foreground" />
            <div className="pt-6">{children}</div>
            {children && <div className="hidden" />}
          </>
        )}

        {variant === "tabbed" && (
          <>
            <div className="absolute top-0 right-0 w-16 h-full border-l border-border bg-muted/20">
              <div className="absolute top-2 left-2 right-2 h-8 border border-border bg-background" />
            </div>
            <div className="absolute top-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)] border-t-2 border-l-2 border-foreground" />
            <div className="absolute bottom-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)] border-b-2 border-l-2 border-foreground" />
            <div className="pr-16">{children}</div>
            {children && <div className="hidden" />}
          </>
        )}

        {variant === "angular" && (
          <>
            <div className="absolute top-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)]">
              <div className="absolute top-0 left-0 w-full border-t-2 border-foreground" />
              <div className="absolute top-0 left-0 h-full border-l-2 border-foreground" />
              <div className="absolute bottom-0 left-0 w-2 h-2 bg-foreground" />
            </div>
            <div className="absolute top-0 right-0 w-[var(--corner-size)] h-[var(--corner-size)]">
              <div className="absolute top-0 right-0 w-full border-t-2 border-foreground" />
              <div className="absolute top-0 right-0 h-full border-r-2 border-foreground" />
              <div className="absolute bottom-0 right-0 w-2 h-2 bg-foreground" />
            </div>
            <div className="absolute bottom-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)]">
              <div className="absolute bottom-0 left-0 w-full border-b-2 border-foreground" />
              <div className="absolute bottom-0 left-0 h-full border-l-2 border-foreground" />
              <div className="absolute top-0 left-0 w-2 h-2 bg-foreground" />
            </div>
            <div className="absolute bottom-0 right-0 w-[var(--corner-size)] h-[var(--corner-size)]">
              <div className="absolute bottom-0 right-0 w-full border-b-2 border-foreground" />
              <div className="absolute bottom-0 right-0 h-full border-r-2 border-foreground" />
              <div className="absolute top-0 right-0 w-2 h-2 bg-foreground" />
            </div>
          </>
        )}

        {variant === "accent" && (
          <>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-foreground">
              <div
                className="absolute top-0 left-0 right-0 h-full"
                style={{
                  background:
                    "repeating-linear-gradient(90deg, currentColor 0, currentColor 2px, transparent 2px, transparent 4px)",
                }}
              />
            </div>
            <div className="absolute bottom-0 left-1/4 w-32 h-1 bg-foreground">
              <div
                className="absolute top-0 left-0 right-0 h-full"
                style={{
                  background:
                    "repeating-linear-gradient(90deg, currentColor 0, currentColor 2px, transparent 2px, transparent 4px)",
                }}
              />
            </div>
            <div className="absolute top-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)] border-t-2 border-l-2 border-foreground" />
            <div className="absolute top-0 right-0 w-[var(--corner-size)] h-[var(--corner-size)] border-t-2 border-r-2 border-foreground" />
            <div className="absolute bottom-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)] border-b-2 border-l-2 border-foreground" />
            <div className="absolute bottom-0 right-0 w-[var(--corner-size)] h-[var(--corner-size)] border-b-2 border-r-2 border-foreground" />
          </>
        )}

        {variant === "window" && (
          <>
            <div className="absolute top-0 left-0 right-0 h-8 border-b border-border bg-muted/30 flex items-center justify-between px-3">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 border border-foreground" />
                <div className="w-2 h-2 border border-foreground" />
                <div className="w-2 h-2 border border-foreground" />
              </div>
              <div className="flex gap-2 text-[10px] uppercase tracking-wider">
                <span>—</span>
                <span>□</span>
                <span>×</span>
              </div>
            </div>
            <div className="absolute top-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)] border-t-2 border-l-2 border-foreground" />
            <div className="absolute top-0 right-0 w-[var(--corner-size)] h-[var(--corner-size)] border-t-2 border-r-2 border-foreground" />
            <div className="absolute bottom-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)] border-b-2 border-l-2 border-foreground" />
            <div className="absolute bottom-0 right-0 w-[var(--corner-size)] h-[var(--corner-size)] border-b-2 border-r-2 border-foreground" />
            <div className="pt-8">{children}</div>
            {children && <div className="hidden" />}
          </>
        )}

        {variant === "folded" && (
          <>
            <div className="absolute top-0 right-0 w-8 h-8 border-l border-b border-border bg-muted/50">
              <div className="absolute top-0 right-0 w-full h-full border-t-2 border-r-2 border-foreground" />
              <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 32 32">
                <line x1="0" y1="32" x2="32" y2="0" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>
            <div className="absolute top-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)] border-t-2 border-l-2 border-foreground" />
            <div className="absolute bottom-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)] border-b-2 border-l-2 border-foreground" />
            <div className="absolute bottom-0 right-0 w-[var(--corner-size)] h-[var(--corner-size)] border-b-2 border-r-2 border-foreground" />
          </>
        )}

        {variant === "labeled" && label && (
          <>
            <div className="absolute top-0 left-0 right-0 h-6 border-b border-border bg-background flex items-center justify-between px-3">
              <span className="text-[10px] uppercase tracking-widest font-bold">{label}</span>
              <div className="flex gap-1">
                <div className="w-1 h-1 bg-foreground" />
                <div className="w-1 h-1 bg-foreground" />
                <div className="w-1 h-1 bg-foreground" />
              </div>
            </div>
            <div className="absolute top-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)] border-t-2 border-l-2 border-foreground" />
            <div className="absolute top-0 right-0 w-[var(--corner-size)] h-[var(--corner-size)] border-t-2 border-r-2 border-foreground" />
            <div className="absolute bottom-0 left-0 w-[var(--corner-size)] h-[var(--corner-size)] border-b-2 border-l-2 border-foreground" />
            <div className="absolute bottom-0 right-0 w-[var(--corner-size)] h-[var(--corner-size)] border-b-2 border-r-2 border-foreground" />
            <div className="pt-6">{children}</div>
            {children && <div className="hidden" />}
          </>
        )}

        {!["panel", "tabbed", "window", "labeled"].includes(variant) && children}
      </div>
    )
  },
)

HudContainer.displayName = "HudContainer"

export { HudContainer }
