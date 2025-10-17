"use client"

import * as React from "react"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

export interface HudStepperStep {
  label: string
  description?: string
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
  ({ steps, currentStep, onStepClick, orientation = "horizontal", allowClickPrevious = true, className }, ref) => {
    const isHorizontal = orientation === "horizontal"

    const handleStepClick = (index: number) => {
      if (allowClickPrevious && index < currentStep) {
        onStepClick?.(index)
      }
    }

    return (
      <div ref={ref} className={cn("font-mono", isHorizontal ? "flex items-center" : "flex flex-col", className)}>
        {steps.map((step, index) => {
          const isCompleted = index < currentStep
          const isCurrent = index === currentStep
          const isClickable = allowClickPrevious && index < currentStep

          return (
            <React.Fragment key={index}>
              <div className={cn("flex items-center gap-3", !isHorizontal && "w-full")}>
                <button
                  onClick={() => handleStepClick(index)}
                  disabled={!isClickable}
                  className={cn(
                    "flex-shrink-0 w-10 h-10 flex items-center justify-center",
                    "border-2 transition-all duration-200 relative",
                    isCompleted && "bg-white/10 border-white",
                    isCurrent && "bg-black/50 border-white shadow-[0_0_20px_rgba(255,255,255,0.3)]",
                    !isCompleted && !isCurrent && "bg-black/50 border-white/30",
                    isClickable && "cursor-pointer hover:border-white/60",
                    !isClickable && "cursor-default",
                  )}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5 text-white" />
                  ) : (
                    <span className={cn("text-sm font-bold", isCurrent ? "text-white" : "text-white/60")}>
                      {index + 1}
                    </span>
                  )}
                  {isCurrent && (
                    <>
                      <span className="absolute top-0 left-0 w-2 h-2 bg-white" />
                      <span className="absolute top-0 right-0 w-2 h-2 bg-white" />
                      <span className="absolute bottom-0 left-0 w-2 h-2 bg-white" />
                      <span className="absolute bottom-0 right-0 w-2 h-2 bg-white" />
                    </>
                  )}
                </button>

                <div className={cn("flex-1", !isHorizontal && "pb-6")}>
                  <div
                    className={cn(
                      "text-sm font-bold",
                      isCurrent ? "text-white" : isCompleted ? "text-white/80" : "text-white/60",
                    )}
                  >
                    {step.label}
                  </div>
                  {step.description && <div className="text-xs text-white/60 mt-1">{step.description}</div>}
                </div>
              </div>

              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "bg-white/30",
                    isHorizontal ? "h-[2px] flex-1 mx-2" : "w-[2px] h-6 ml-5",
                    isCompleted && "bg-white",
                  )}
                />
              )}
            </React.Fragment>
          )
        })}
      </div>
    )
  },
)
HudStepper.displayName = "HudStepper"

export { HudStepper }
