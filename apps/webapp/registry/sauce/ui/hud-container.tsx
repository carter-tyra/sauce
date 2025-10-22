"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export interface HudContainerProps
  extends React.HTMLAttributes<HTMLDivElement> {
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
  colors?: {
    corner?: string // Color for corner decorations
    border?: string // Color for border lines
    accent?: string // Color for accent elements (dots, fills, etc)
    background?: string // Color for panel backgrounds
    text?: string // Color for text elements
  }
}

const HudContainer = React.forwardRef<HTMLDivElement, HudContainerProps>(
  (
    {
      className,
      variant = "default",
      label,
      cornerSize = "md",
      glowEffect = false,
      colors,
      children,
      ...props
    },
    ref
  ) => {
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
          "border-border relative overflow-visible border p-6",
          glowEffect && "shadow-[0_0_20px_rgba(255,255,255,0.1)]",
          className
        )}
        style={
          {
            "--corner-size": size,
            "--hud-corner-color": colors?.corner || "currentColor",
            "--hud-border-color": colors?.border || "currentColor",
            "--hud-accent-color": colors?.accent || "currentColor",
            "--hud-bg-color": colors?.background || "currentColor",
            "--hud-text-color": colors?.text || "currentColor",
          } as React.CSSProperties
        }
        {...props}
      >
        {/* Variant-specific decorations */}
        {variant === "default" && (
          <>
            <span
              className="pointer-events-none absolute -top-[1px] -left-[1px] z-10"
              style={{ color: "var(--hud-corner-color)" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 6 6"
                fill="none"
              >
                <path
                  d="M1 6L1 1L6 1"
                  stroke="currentColor"
                  strokeMiterlimit="10"
                />
              </svg>
            </span>
            <div
              className="pointer-events-none absolute -top-[1px] -right-[1px] z-10 h-[var(--corner-size)] w-[var(--corner-size)] border-t-2 border-r-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <span
              className="pointer-events-none absolute -bottom-[1px] -left-[1px] z-10"
              style={{ color: "var(--hud-corner-color)" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 6 6"
                fill="none"
              >
                <path
                  d="M6.00049 5L1.00049 5L1.00049 -3.17905e-07"
                  stroke="currentColor"
                  strokeMiterlimit="10"
                />
              </svg>
            </span>
            <span
              className="pointer-events-none absolute -right-[1px] -bottom-[1px] z-10"
              style={{ color: "var(--hud-corner-color)" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 6 6"
                fill="none"
              >
                <path
                  d="M5 0L5 5L-9.93476e-08 5"
                  stroke="currentColor"
                  strokeMiterlimit="10"
                />
              </svg>
            </span>
            <span
              className="pointer-events-none absolute top-2 right-2 z-10"
              style={{ color: "var(--hud-accent-color)" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="6"
                height="6"
                viewBox="0 0 3 3"
                fill="none"
              >
                <path d="M0 0H3V3H0V0Z" fill="currentColor" />
              </svg>
            </span>
          </>
        )}

        {variant === "notched" && (
          <>
            <div className="absolute top-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)]">
              <div
                className="absolute top-0 left-0 h-1 w-full"
                style={{ backgroundColor: "var(--hud-corner-color)" }}
              />
              <div
                className="absolute top-0 left-0 h-full w-1"
                style={{ backgroundColor: "var(--hud-corner-color)" }}
              />
              <div
                className="absolute top-0 right-0 h-2 w-1"
                style={{ backgroundColor: "var(--hud-accent-color)" }}
              />
              <div
                className="absolute bottom-0 left-0 h-1 w-2"
                style={{ backgroundColor: "var(--hud-accent-color)" }}
              />
            </div>
            <div className="absolute top-0 right-0 h-[var(--corner-size)] w-[var(--corner-size)]">
              <div
                className="absolute top-0 right-0 h-1 w-full"
                style={{ backgroundColor: "var(--hud-corner-color)" }}
              />
              <div
                className="absolute top-0 right-0 h-full w-1"
                style={{ backgroundColor: "var(--hud-corner-color)" }}
              />
              <div
                className="absolute top-0 left-0 h-2 w-1"
                style={{ backgroundColor: "var(--hud-accent-color)" }}
              />
              <div
                className="absolute right-0 bottom-0 h-1 w-2"
                style={{ backgroundColor: "var(--hud-accent-color)" }}
              />
            </div>
            <div className="absolute bottom-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)]">
              <div
                className="absolute bottom-0 left-0 h-1 w-full"
                style={{ backgroundColor: "var(--hud-corner-color)" }}
              />
              <div
                className="absolute bottom-0 left-0 h-full w-1"
                style={{ backgroundColor: "var(--hud-corner-color)" }}
              />
              <div
                className="absolute top-0 left-0 h-1 w-2"
                style={{ backgroundColor: "var(--hud-accent-color)" }}
              />
              <div
                className="absolute right-0 bottom-0 h-2 w-1"
                style={{ backgroundColor: "var(--hud-accent-color)" }}
              />
            </div>
            <div className="absolute right-0 bottom-0 h-[var(--corner-size)] w-[var(--corner-size)]">
              <div
                className="absolute right-0 bottom-0 h-1 w-full"
                style={{ backgroundColor: "var(--hud-corner-color)" }}
              />
              <div
                className="absolute right-0 bottom-0 h-full w-1"
                style={{ backgroundColor: "var(--hud-corner-color)" }}
              />
              <div
                className="absolute top-0 right-0 h-2 w-1"
                style={{ backgroundColor: "var(--hud-accent-color)" }}
              />
              <div
                className="absolute bottom-0 left-0 h-1 w-2"
                style={{ backgroundColor: "var(--hud-accent-color)" }}
              />
            </div>
          </>
        )}

        {variant === "damaged" && (
          <>
            <svg
              className="absolute top-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)]"
              viewBox="0 0 20 20"
              style={{ color: "var(--hud-corner-color)" }}
            >
              <path
                d="M 0 2 L 2 0 L 18 0 L 20 2 L 20 4 L 18 4 L 18 2 L 2 2 L 2 18 L 4 18 L 4 20 L 2 20 L 0 18 Z"
                fill="currentColor"
              />
            </svg>
            <svg
              className="absolute top-0 right-0 h-[var(--corner-size)] w-[var(--corner-size)]"
              viewBox="0 0 20 20"
              style={{ color: "var(--hud-corner-color)" }}
            >
              <path
                d="M 20 2 L 18 0 L 2 0 L 0 2 L 0 4 L 2 4 L 2 2 L 18 2 L 18 18 L 16 18 L 16 20 L 18 20 L 20 18 Z"
                fill="currentColor"
              />
            </svg>
            <svg
              className="absolute bottom-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)]"
              viewBox="0 0 20 20"
              style={{ color: "var(--hud-corner-color)" }}
            >
              <path
                d="M 0 18 L 2 20 L 18 20 L 20 18 L 20 16 L 18 16 L 18 18 L 2 18 L 2 2 L 4 2 L 4 0 L 2 0 L 0 2 Z"
                fill="currentColor"
              />
            </svg>
            <svg
              className="absolute right-0 bottom-0 h-[var(--corner-size)] w-[var(--corner-size)]"
              viewBox="0 0 20 20"
              style={{ color: "var(--hud-corner-color)" }}
            >
              <path
                d="M 20 18 L 18 20 L 2 20 L 0 18 L 0 16 L 2 16 L 2 18 L 18 18 L 18 2 L 16 2 L 16 0 L 18 0 L 20 2 Z"
                fill="currentColor"
              />
            </svg>
          </>
        )}

        {variant === "circular" && (
          <>
            <div
              className="bg-background absolute top-0 left-0 h-3 w-3 rounded-full border-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div
              className="bg-background absolute top-0 right-0 h-3 w-3 rounded-full border-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div
              className="bg-background absolute bottom-0 left-0 h-3 w-3 rounded-full border-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div
              className="bg-background absolute right-0 bottom-0 h-3 w-3 rounded-full border-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div
              className="absolute top-0 right-[var(--corner-size)] left-[var(--corner-size)] h-px"
              style={{ backgroundColor: "var(--hud-border-color)" }}
            />
            <div
              className="absolute right-[var(--corner-size)] bottom-0 left-[var(--corner-size)] h-px"
              style={{ backgroundColor: "var(--hud-border-color)" }}
            />
            <div
              className="absolute top-[var(--corner-size)] bottom-[var(--corner-size)] left-0 w-px"
              style={{ backgroundColor: "var(--hud-border-color)" }}
            />
            <div
              className="absolute top-[var(--corner-size)] right-0 bottom-[var(--corner-size)] w-px"
              style={{ backgroundColor: "var(--hud-border-color)" }}
            />
          </>
        )}

        {variant === "striped" && (
          <>
            <div className="absolute top-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)]">
              <div
                className="absolute top-0 left-0 h-full w-full"
                style={{
                  color: "var(--hud-corner-color)",
                  background:
                    "repeating-linear-gradient(45deg, currentColor 0, currentColor 1px, transparent 1px, transparent 3px)",
                }}
              />
            </div>
            <div className="absolute top-0 right-0 h-[var(--corner-size)] w-[var(--corner-size)]">
              <div
                className="absolute top-0 right-0 h-full w-full"
                style={{
                  color: "var(--hud-corner-color)",
                  background:
                    "repeating-linear-gradient(-45deg, currentColor 0, currentColor 1px, transparent 1px, transparent 3px)",
                }}
              />
            </div>
            <div className="absolute bottom-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)]">
              <div
                className="absolute bottom-0 left-0 h-full w-full"
                style={{
                  color: "var(--hud-corner-color)",
                  background:
                    "repeating-linear-gradient(-45deg, currentColor 0, currentColor 1px, transparent 1px, transparent 3px)",
                }}
              />
            </div>
            <div className="absolute right-0 bottom-0 h-[var(--corner-size)] w-[var(--corner-size)]">
              <div
                className="absolute right-0 bottom-0 h-full w-full"
                style={{
                  color: "var(--hud-corner-color)",
                  background:
                    "repeating-linear-gradient(45deg, currentColor 0, currentColor 1px, transparent 1px, transparent 3px)",
                }}
              />
            </div>
            <div
              className="absolute top-0 right-[var(--corner-size)] left-[var(--corner-size)] h-px"
              style={{ backgroundColor: "var(--hud-border-color)" }}
            />
            <div
              className="absolute right-[var(--corner-size)] bottom-0 left-[var(--corner-size)] h-px"
              style={{ backgroundColor: "var(--hud-border-color)" }}
            />
            <div
              className="absolute top-[var(--corner-size)] bottom-[var(--corner-size)] left-0 w-px"
              style={{ backgroundColor: "var(--hud-border-color)" }}
            />
            <div
              className="absolute top-[var(--corner-size)] right-0 bottom-[var(--corner-size)] w-px"
              style={{ backgroundColor: "var(--hud-border-color)" }}
            />
          </>
        )}

        {variant === "panel" && (
          <>
            <div
              className="border-border absolute top-0 right-0 left-0 h-6 border-b"
              style={{ backgroundColor: "var(--hud-bg-color)", opacity: 0.3 }}
            >
              <div className="absolute top-1 right-1 left-1 flex h-1 gap-1">
                <div
                  className="h-full w-8"
                  style={{
                    backgroundColor: "var(--hud-accent-color)",
                    opacity: 0.2,
                  }}
                />
                <div
                  className="h-full w-8"
                  style={{
                    backgroundColor: "var(--hud-accent-color)",
                    opacity: 0.2,
                  }}
                />
                <div
                  className="h-full w-8"
                  style={{
                    backgroundColor: "var(--hud-accent-color)",
                    opacity: 0.2,
                  }}
                />
              </div>
            </div>
            <div
              className="absolute top-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)] border-t-2 border-l-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div
              className="absolute top-0 right-0 h-[var(--corner-size)] w-[var(--corner-size)] border-t-2 border-r-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div
              className="absolute bottom-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)] border-b-2 border-l-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div
              className="absolute right-0 bottom-0 h-[var(--corner-size)] w-[var(--corner-size)] border-r-2 border-b-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div className="pt-6">{children}</div>
            {children && <div className="hidden" />}
          </>
        )}

        {variant === "tabbed" && (
          <>
            <div
              className="border-border absolute top-0 right-0 h-full w-16 border-l"
              style={{ backgroundColor: "var(--hud-bg-color)", opacity: 0.2 }}
            >
              <div className="border-border bg-background absolute top-2 right-2 left-2 h-8 border" />
            </div>
            <div
              className="absolute top-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)] border-t-2 border-l-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div
              className="absolute bottom-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)] border-b-2 border-l-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div className="pr-16">{children}</div>
            {children && <div className="hidden" />}
          </>
        )}

        {variant === "angular" && (
          <>
            <div className="absolute top-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)]">
              <div
                className="absolute top-0 left-0 w-full border-t-2"
                style={{ borderColor: "var(--hud-corner-color)" }}
              />
              <div
                className="absolute top-0 left-0 h-full border-l-2"
                style={{ borderColor: "var(--hud-corner-color)" }}
              />
              <div
                className="absolute bottom-0 left-0 h-2 w-2"
                style={{ backgroundColor: "var(--hud-accent-color)" }}
              />
            </div>
            <div className="absolute top-0 right-0 h-[var(--corner-size)] w-[var(--corner-size)]">
              <div
                className="absolute top-0 right-0 w-full border-t-2"
                style={{ borderColor: "var(--hud-corner-color)" }}
              />
              <div
                className="absolute top-0 right-0 h-full border-r-2"
                style={{ borderColor: "var(--hud-corner-color)" }}
              />
              <div
                className="absolute right-0 bottom-0 h-2 w-2"
                style={{ backgroundColor: "var(--hud-accent-color)" }}
              />
            </div>
            <div className="absolute bottom-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)]">
              <div
                className="absolute bottom-0 left-0 w-full border-b-2"
                style={{ borderColor: "var(--hud-corner-color)" }}
              />
              <div
                className="absolute bottom-0 left-0 h-full border-l-2"
                style={{ borderColor: "var(--hud-corner-color)" }}
              />
              <div
                className="absolute top-0 left-0 h-2 w-2"
                style={{ backgroundColor: "var(--hud-accent-color)" }}
              />
            </div>
            <div className="absolute right-0 bottom-0 h-[var(--corner-size)] w-[var(--corner-size)]">
              <div
                className="absolute right-0 bottom-0 w-full border-b-2"
                style={{ borderColor: "var(--hud-corner-color)" }}
              />
              <div
                className="absolute right-0 bottom-0 h-full border-r-2"
                style={{ borderColor: "var(--hud-corner-color)" }}
              />
              <div
                className="absolute top-0 right-0 h-2 w-2"
                style={{ backgroundColor: "var(--hud-accent-color)" }}
              />
            </div>
          </>
        )}

        {variant === "accent" && (
          <>
            <div className="absolute top-0 left-1/2 h-1 w-24 -translate-x-1/2">
              <div
                className="absolute top-0 right-0 left-0 h-full"
                style={{
                  color: "var(--hud-accent-color)",
                  background:
                    "repeating-linear-gradient(90deg, currentColor 0, currentColor 2px, transparent 2px, transparent 4px)",
                }}
              />
            </div>
            <div className="absolute bottom-0 left-1/4 h-1 w-32">
              <div
                className="absolute top-0 right-0 left-0 h-full"
                style={{
                  color: "var(--hud-accent-color)",
                  background:
                    "repeating-linear-gradient(90deg, currentColor 0, currentColor 2px, transparent 2px, transparent 4px)",
                }}
              />
            </div>
            <div
              className="absolute top-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)] border-t-2 border-l-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div
              className="absolute top-0 right-0 h-[var(--corner-size)] w-[var(--corner-size)] border-t-2 border-r-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div
              className="absolute bottom-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)] border-b-2 border-l-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div
              className="absolute right-0 bottom-0 h-[var(--corner-size)] w-[var(--corner-size)] border-r-2 border-b-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
          </>
        )}

        {variant === "window" && (
          <>
            <div
              className="border-border absolute top-0 right-0 left-0 flex h-8 items-center justify-between border-b px-3"
              style={{ backgroundColor: "var(--hud-bg-color)", opacity: 0.3 }}
            >
              <div className="flex gap-1.5">
                <div
                  className="h-2 w-2 border"
                  style={{ borderColor: "var(--hud-accent-color)" }}
                />
                <div
                  className="h-2 w-2 border"
                  style={{ borderColor: "var(--hud-accent-color)" }}
                />
                <div
                  className="h-2 w-2 border"
                  style={{ borderColor: "var(--hud-accent-color)" }}
                />
              </div>
              <div
                className="flex gap-2 text-[10px] tracking-wider uppercase"
                style={{ color: "var(--hud-text-color)" }}
              >
                <span>—</span>
                <span>□</span>
                <span>×</span>
              </div>
            </div>
            <div
              className="absolute top-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)] border-t-2 border-l-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div
              className="absolute top-0 right-0 h-[var(--corner-size)] w-[var(--corner-size)] border-t-2 border-r-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div
              className="absolute bottom-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)] border-b-2 border-l-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div
              className="absolute right-0 bottom-0 h-[var(--corner-size)] w-[var(--corner-size)] border-r-2 border-b-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div className="pt-8">{children}</div>
            {children && <div className="hidden" />}
          </>
        )}

        {variant === "folded" && (
          <>
            <div
              className="border-border absolute top-0 right-0 h-8 w-8 border-b border-l"
              style={{ backgroundColor: "var(--hud-bg-color)", opacity: 0.5 }}
            >
              <div
                className="absolute top-0 right-0 h-full w-full border-t-2 border-r-2"
                style={{ borderColor: "var(--hud-corner-color)" }}
              />
              <svg
                className="absolute top-0 left-0 h-full w-full"
                viewBox="0 0 32 32"
                style={{ color: "var(--hud-accent-color)" }}
              >
                <line
                  x1="0"
                  y1="32"
                  x2="32"
                  y2="0"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
            </div>
            <div
              className="absolute top-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)] border-t-2 border-l-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div
              className="absolute bottom-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)] border-b-2 border-l-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div
              className="absolute right-0 bottom-0 h-[var(--corner-size)] w-[var(--corner-size)] border-r-2 border-b-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
          </>
        )}

        {variant === "labeled" && label && (
          <>
            <div className="border-border bg-background absolute top-0 right-0 left-0 flex h-6 items-center justify-between border-b px-3">
              <span
                className="text-[10px] font-bold tracking-widest uppercase"
                style={{ color: "var(--hud-text-color)" }}
              >
                {label}
              </span>
              <div className="flex gap-1">
                <div
                  className="h-1 w-1"
                  style={{ backgroundColor: "var(--hud-accent-color)" }}
                />
                <div
                  className="h-1 w-1"
                  style={{ backgroundColor: "var(--hud-accent-color)" }}
                />
                <div
                  className="h-1 w-1"
                  style={{ backgroundColor: "var(--hud-accent-color)" }}
                />
              </div>
            </div>
            <div
              className="absolute top-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)] border-t-2 border-l-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div
              className="absolute top-0 right-0 h-[var(--corner-size)] w-[var(--corner-size)] border-t-2 border-r-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div
              className="absolute bottom-0 left-0 h-[var(--corner-size)] w-[var(--corner-size)] border-b-2 border-l-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div
              className="absolute right-0 bottom-0 h-[var(--corner-size)] w-[var(--corner-size)] border-r-2 border-b-2"
              style={{ borderColor: "var(--hud-corner-color)" }}
            />
            <div className="pt-6">{children}</div>
            {children && <div className="hidden" />}
          </>
        )}

        {!["panel", "tabbed", "window", "labeled"].includes(variant) &&
          children}
      </div>
    )
  }
)

HudContainer.displayName = "HudContainer"

export { HudContainer }
