"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

import { HudBadge } from "./hud-badge"
import { HudButton } from "./hud-button"
import { HudCheckbox } from "./hud-checkbox"
import { HudSelect } from "./hud-select"
import { HudSlider } from "./hud-slider"
import { HudSwitch } from "./hud-switch"

type ControlWidth = "full" | "half" | "auto"

export interface HudFilterPanelSection {
  id: string
  title?: string
  description?: string
  accent?: React.ReactNode
  columns?: 1 | 2 | 3
  layoutGap?: "normal" | "compact"
  controls: HudFilterControl[]
}

interface BaseControl {
  id: string
  width?: ControlWidth
}

export interface HudFilterCheckboxControl extends BaseControl {
  type: "checkbox"
  label: string
  description?: string
  badge?: string
  props?: Omit<React.ComponentProps<typeof HudCheckbox>, "label">
}

export interface HudFilterSwitchControl extends BaseControl {
  type: "switch"
  label: string
  description?: string
  props?: Omit<React.ComponentProps<typeof HudSwitch>, "type">
}

export interface HudFilterSliderControl extends BaseControl {
  type: "slider"
  label?: string
  subtitle?: string
  props: React.ComponentProps<typeof HudSlider>
}

export interface HudFilterSelectControl extends BaseControl {
  type: "select"
  props: React.ComponentProps<typeof HudSelect>
  helperText?: string
}

export interface HudFilterButtonGroupControl extends BaseControl {
  type: "button-group"
  label?: string
  description?: string
  value?: string
  segmented?: boolean
  options: Array<{
    label: string
    value: string
    icon?: React.ReactNode
    hint?: string
    active?: boolean
  }>
  onSelect?: (value: string) => void
}

export interface HudFilterCustomControl extends BaseControl {
  type: "custom"
  render: () => React.ReactNode
}

export type HudFilterControl =
  | HudFilterCheckboxControl
  | HudFilterSwitchControl
  | HudFilterSliderControl
  | HudFilterSelectControl
  | HudFilterButtonGroupControl
  | HudFilterCustomControl

export interface HudFilterPanelProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  sections: HudFilterPanelSection[]
  headerActions?: React.ReactNode
  footer?: React.ReactNode
  onReset?: () => void
}

const widthClasses: Record<ControlWidth, string> = {
  auto: "",
  half: "sm:col-span-1",
  full: "sm:col-span-full",
}

const resolveWidth = (control: HudFilterControl, columns: number) => {
  if ((control.width === "auto" || !control.width) && columns === 1) return ""
  if (!control.width && columns > 1) return "sm:col-span-1"
  if (control.width) return widthClasses[control.width]
  return ""
}

const HudFilterPanel = React.forwardRef<HTMLDivElement, HudFilterPanelProps>(
  (
    {
      className,
      title,
      description,
      sections,
      headerActions,
      footer,
      onReset,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "border-border bg-card hud-corner-tl hud-corner-tr hud-corner-bl hud-corner-br flex h-full flex-col border",
          className
        )}
        {...props}
      >
        {(title || description || headerActions) && (
          <div className="border-border flex flex-wrap items-start justify-between gap-3 border-b bg-black/60 px-4 py-3">
            <div className="space-y-1">
              {title && (
                <h3 className="text-foreground font-mono text-sm font-semibold tracking-[0.4em] uppercase">
                  {title}
                </h3>
              )}
              {description && (
                <p className="text-muted-foreground font-sans text-xs tracking-widest uppercase">
                  {description}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase">
              {onReset && (
                <HudButton
                  variant="outline"
                  size="sm"
                  corners="all"
                  onClick={onReset}
                >
                  Reset
                </HudButton>
              )}
              {headerActions}
            </div>
          </div>
        )}

        <div className="flex-1 space-y-6 overflow-y-auto px-4 py-5">
          {sections.map((section) => {
            const columns = section.columns ?? 2
            const gridColumns =
              columns === 1
                ? "grid-cols-1"
                : columns === 2
                  ? "grid-cols-1 sm:grid-cols-2"
                  : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"

            return (
              <section
                key={section.id}
                className="border-border/60 rounded-sm border bg-black/40 p-4 shadow-[inset_0_0_20px_rgba(255,255,255,0.04)]"
              >
                {(section.title || section.description || section.accent) && (
                  <header className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-1">
                      {section.title && (
                        <h4 className="text-muted-foreground font-mono text-xs tracking-[0.35em] uppercase">
                          {section.title}
                        </h4>
                      )}
                      {section.description && (
                        <p className="text-muted-foreground/80 font-sans text-[11px] tracking-widest uppercase">
                          {section.description}
                        </p>
                      )}
                    </div>
                    {section.accent}
                  </header>
                )}

                <div
                  className={cn(
                    "grid gap-4",
                    gridColumns,
                    section.layoutGap === "compact" && "gap-3",
                    columns === 3 && "xl:gap-6"
                  )}
                >
                  {section.controls.map((control) => {
                    const span = resolveWidth(control, columns)

                    if (control.type === "custom") {
                      return (
                        <div key={control.id} className={cn("space-y-2", span)}>
                          {control.render()}
                        </div>
                      )
                    }

                    if (control.type === "checkbox") {
                      return (
                        <div key={control.id} className={cn("space-y-2", span)}>
                          <HudCheckbox {...control.props} />
                          {control.description && (
                            <p className="text-muted-foreground/80 font-sans text-[11px] tracking-widest uppercase">
                              {control.description}
                            </p>
                          )}
                          {control.badge && (
                            <HudBadge
                              variant="hud"
                              className="border-transparent bg-black/70 px-2 py-0 font-mono text-[10px]"
                            >
                              {control.badge}
                            </HudBadge>
                          )}
                        </div>
                      )
                    }

                    if (control.type === "switch") {
                      return (
                        <div key={control.id} className={cn("space-y-2", span)}>
                          <HudSwitch {...control.props} />
                          {control.description && (
                            <p className="text-muted-foreground/80 font-sans text-[11px] tracking-widest uppercase">
                              {control.description}
                            </p>
                          )}
                        </div>
                      )
                    }

                    if (control.type === "slider") {
                      return (
                        <div key={control.id} className={cn("space-y-2", span)}>
                          <HudSlider {...control.props} />
                          {control.subtitle && (
                            <p className="text-muted-foreground/80 font-sans text-[11px] tracking-widest uppercase">
                              {control.subtitle}
                            </p>
                          )}
                        </div>
                      )
                    }

                    if (control.type === "select") {
                      return (
                        <div key={control.id} className={cn("space-y-2", span)}>
                          <HudSelect {...control.props} />
                          {control.helperText && (
                            <p className="text-muted-foreground/80 font-sans text-[11px] tracking-widest uppercase">
                              {control.helperText}
                            </p>
                          )}
                        </div>
                      )
                    }

                    if (control.type === "button-group") {
                      return (
                        <div key={control.id} className={cn("space-y-2", span)}>
                          {(control.label || control.description) && (
                            <div className="flex flex-col gap-1">
                              {control.label && (
                                <span className="text-muted-foreground font-mono text-xs tracking-[0.35em] uppercase">
                                  {control.label}
                                </span>
                              )}
                              {control.description && (
                                <p className="text-muted-foreground/80 font-sans text-[11px] tracking-widest uppercase">
                                  {control.description}
                                </p>
                              )}
                            </div>
                          )}

                          <div
                            className={cn(
                              "flex flex-wrap gap-2",
                              control.segmented &&
                                "border-border/60 rounded-sm border bg-black/40 p-1"
                            )}
                          >
                            {control.options.map((option) => {
                              const isActive = control.value
                                ? control.value === option.value
                                : (option.active ?? false)
                              return (
                                <HudButton
                                  key={option.value}
                                  type="button"
                                  variant={
                                    isActive
                                      ? "default"
                                      : control.segmented
                                        ? "ghost"
                                        : "hud"
                                  }
                                  size="sm"
                                  corners="all"
                                  onClick={() =>
                                    control.onSelect?.(option.value)
                                  }
                                  className={cn(
                                    "min-w-[3rem] justify-between",
                                    isActive &&
                                      "shadow-[0_0_18px_rgba(255,255,255,0.25)]"
                                  )}
                                >
                                  <span className="flex items-center gap-2">
                                    {option.icon}
                                    {option.label}
                                  </span>
                                  {option.hint && (
                                    <span className="text-muted-foreground/80 text-[9px] tracking-[0.35em] uppercase">
                                      {option.hint}
                                    </span>
                                  )}
                                </HudButton>
                              )
                            })}
                          </div>
                        </div>
                      )
                    }

                    return null
                  })}
                </div>
              </section>
            )
          })}
        </div>

        {footer && (
          <footer className="border-border text-muted-foreground border-t bg-black/60 px-4 py-3 font-sans text-xs tracking-widest uppercase">
            {footer}
          </footer>
        )}
      </div>
    )
  }
)
HudFilterPanel.displayName = "HudFilterPanel"

export { HudFilterPanel }
