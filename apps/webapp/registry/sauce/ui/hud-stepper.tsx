"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

export interface HudStepperStep {
  label: string
  description?: string
  icon?: React.ReactNode
}

export interface HudStepperProps {
  steps: HudStepperStep[]
  currentStep: number
  onStepClick?: (step: number) => void
  orientation?: "horizontal" | "vertical"
  allowClickPrevious?: boolean
  className?: string
}

const HudStepper = React.forwardRef<HTMLDivElement, HudStepperProps>(
  (
    {
      steps,
      currentStep,
      onStepClick,
      orientation = "horizontal",
      allowClickPrevious = true,
      className,
    },
    ref
  ) => {
    const isHorizontal = orientation === "horizontal"

    const handleStepClick = (index: number) => {
      if (allowClickPrevious && index < currentStep) {
        onStepClick?.(index)
      }
    }

    return (
      <div
        ref={ref}
        className={cn(
          "font-mono",
          isHorizontal ? "flex items-center" : "flex flex-col space-y-1",
          className
        )}
      >
        {steps.map((step, index) => {
          const isCompleted = index < currentStep
          const isCurrent = index === currentStep
          const isClickable = allowClickPrevious && index < currentStep

          return (
            <React.Fragment key={index}>
              <div
                className={cn(
                  "flex",
                  isHorizontal
                    ? "flex-col items-center gap-2"
                    : "w-full items-center gap-4"
                )}
              >
                {/* Step Node */}
                <button
                  onClick={() => handleStepClick(index)}
                  disabled={!isClickable}
                  className={cn(
                    "group relative flex flex-shrink-0 items-center justify-center transition-all duration-200",
                    isHorizontal ? "h-10 w-10" : "h-11 w-11",
                    "[clip-path:polygon(6px_0,100%_0,100%_calc(100%-6px),calc(100%-6px)_100%,0_100%,0_6px)]",
                    "bg-background border-border/40 border",
                    isCompleted && "border-cyan-500/60 bg-cyan-950/30",
                    isCurrent && "border-cyan-400 bg-cyan-950/50",
                    !isCompleted &&
                      !isCurrent &&
                      "border-border/30 bg-background/60",
                    isClickable &&
                      "cursor-pointer hover:border-cyan-400/60 hover:bg-cyan-950/30",
                    !isClickable && "cursor-default"
                  )}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  {/* Corner accents */}
                  {isCurrent && (
                    <>
                      <span className="absolute top-0 left-0 h-1.5 w-1.5 border-t border-l border-cyan-400" />
                      <span className="absolute top-0 right-0 h-1.5 w-1.5 border-t border-r border-cyan-400" />
                      <span className="absolute bottom-0 left-0 h-1.5 w-1.5 border-b border-l border-cyan-400" />
                      <span className="absolute right-0 bottom-0 h-1.5 w-1.5 border-r border-b border-cyan-400" />
                    </>
                  )}

                  {/* Content */}
                  <span className="relative z-10">
                    {isCompleted ? (
                      <Check
                        className={cn(
                          "h-5 w-5 transition-colors",
                          "text-cyan-400"
                        )}
                      />
                    ) : step.icon ? (
                      <span
                        className={cn(
                          "flex items-center justify-center transition-colors [&>svg]:h-5 [&>svg]:w-5",
                          isCurrent ? "text-cyan-400" : "text-muted-foreground"
                        )}
                      >
                        {step.icon}
                      </span>
                    ) : (
                      <span
                        className={cn(
                          "font-mono text-sm font-medium tracking-wide uppercase transition-colors",
                          isCurrent
                            ? "text-cyan-400"
                            : isCompleted
                              ? "text-cyan-400/80"
                              : "text-muted-foreground"
                        )}
                      >
                        {index + 1}
                      </span>
                    )}
                  </span>
                </button>

                {/* Step Label */}
                <div
                  className={cn(
                    isHorizontal
                      ? "flex flex-col items-center gap-0.5 text-center"
                      : "flex-1 space-y-0.5"
                  )}
                >
                  <div
                    className={cn(
                      "flex items-center gap-2 font-mono text-xs font-medium tracking-wide uppercase transition-colors",
                      isCurrent
                        ? "text-foreground"
                        : isCompleted
                          ? "text-foreground/80"
                          : "text-muted-foreground"
                    )}
                  >
                    {step.label}
                    {isCurrent && !isHorizontal && (
                      <span className="flex items-center gap-1 font-mono text-[10px] tracking-wider text-cyan-400">
                        <span className="h-1 w-1 animate-pulse rounded-full bg-cyan-400" />
                        ACTIVE
                      </span>
                    )}
                  </div>
                  {step.description && !isHorizontal && (
                    <div
                      className={cn(
                        "font-mono text-xs tracking-wide transition-colors",
                        isCurrent
                          ? "text-muted-foreground"
                          : isCompleted
                            ? "text-muted-foreground/70"
                            : "text-muted-foreground/60"
                      )}
                    >
                      {step.description}
                    </div>
                  )}
                </div>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "relative transition-colors duration-300",
                    isHorizontal
                      ? "h-[2px] flex-1"
                      : "ml-[1.313rem] h-6 w-[2px]",
                    isCompleted || isCurrent ? "bg-cyan-500/40" : "bg-border/30"
                  )}
                >
                  {/* Progress indicator dot */}
                  {(isCompleted || isCurrent) && (
                    <span
                      className={cn(
                        "absolute rounded-full bg-cyan-400 transition-all",
                        isHorizontal
                          ? "top-1/2 left-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2"
                          : "top-1/2 left-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2"
                      )}
                    />
                  )}
                </div>
              )}
            </React.Fragment>
          )
        })}
      </div>
    )
  }
)
HudStepper.displayName = "HudStepper"

export { HudStepper }
