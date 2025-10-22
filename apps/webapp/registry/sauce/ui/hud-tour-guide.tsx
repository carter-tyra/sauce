"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

import { cn } from "@/lib/utils"

import { HudBadge } from "./hud-badge"
import { HudButton } from "./hud-button"

export interface TourStep {
  target: string | HTMLElement | (() => HTMLElement | null)
  title: string
  content: React.ReactNode
  placement?: "top" | "bottom" | "left" | "right"
  offset?: number
}

export interface HudTourGuideProps {
  steps: TourStep[]
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onComplete?: () => void
  variant?: "spotlight" | "tooltip"
  showProgress?: boolean
  className?: string
}

export function HudTourGuide({
  steps,
  open = false,
  onOpenChange,
  onComplete,
  variant = "spotlight",
  showProgress = true,
  className,
}: HudTourGuideProps) {
  const [currentStep, setCurrentStep] = React.useState(0)
  const [position, setPosition] = React.useState({ top: 0, left: 0 })
  const tooltipRef = React.useRef<HTMLDivElement>(null)

  const step = steps[currentStep]

  const getTargetElement = React.useCallback(
    (target: TourStep["target"]): HTMLElement | null => {
      if (typeof target === "string") {
        return document.querySelector(target)
      }
      if (typeof target === "function") {
        return target()
      }
      return target
    },
    []
  )

  const calculatePosition = React.useCallback(() => {
    if (!step || !tooltipRef.current) return

    const targetElement = getTargetElement(step.target)
    if (!targetElement) return

    const targetRect = targetElement.getBoundingClientRect()
    const tooltipRect = tooltipRef.current.getBoundingClientRect()
    const offset = step.offset ?? 16

    let top = 0
    let left = 0

    switch (step.placement ?? "bottom") {
      case "top":
        top = targetRect.top - tooltipRect.height - offset
        left = targetRect.left + (targetRect.width - tooltipRect.width) / 2
        break
      case "bottom":
        top = targetRect.bottom + offset
        left = targetRect.left + (targetRect.width - tooltipRect.width) / 2
        break
      case "left":
        top = targetRect.top + (targetRect.height - tooltipRect.height) / 2
        left = targetRect.left - tooltipRect.width - offset
        break
      case "right":
        top = targetRect.top + (targetRect.height - tooltipRect.height) / 2
        left = targetRect.right + offset
        break
    }

    setPosition({ top, left })
  }, [step, getTargetElement])

  React.useEffect(() => {
    if (open) {
      calculatePosition()
      window.addEventListener("resize", calculatePosition)
      window.addEventListener("scroll", calculatePosition, true)
      return () => {
        window.removeEventListener("resize", calculatePosition)
        window.removeEventListener("scroll", calculatePosition, true)
      }
    }
  }, [open, calculatePosition])

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete?.()
      onOpenChange?.(false)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSkip = () => {
    onOpenChange?.(false)
  }

  if (!open || !step) return null

  const targetElement = getTargetElement(step.target)
  if (!targetElement) return null

  const targetRect = targetElement.getBoundingClientRect()

  return (
    <>
      {/* Overlay */}
      {variant === "spotlight" && (
        <div
          className="fixed inset-0 z-50"
          style={{
            background: `radial-gradient(circle at ${targetRect.left + targetRect.width / 2}px ${targetRect.top + targetRect.height / 2}px, transparent ${Math.max(targetRect.width, targetRect.height) / 2 + 10}px, rgba(0, 0, 0, 0.75) ${Math.max(targetRect.width, targetRect.height) / 2 + 50}px)`,
          }}
        />
      )}

      {/* Highlight Ring */}
      <div
        className="border-foreground pointer-events-none fixed z-50 rounded border-2 transition-all"
        style={{
          top: targetRect.top - 4,
          left: targetRect.left - 4,
          width: targetRect.width + 8,
          height: targetRect.height + 8,
        }}
      />

      {/* Tooltip */}
      <div
        ref={tooltipRef}
        className={cn(
          "border-foreground/20 bg-background fixed z-50 w-80 border p-4 shadow-lg",
          className
        )}
        style={{
          top: position.top,
          left: position.left,
        }}
      >
        {/* Header */}
        <div className="mb-3 flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-foreground font-mono text-sm tracking-wider uppercase">
              {step.title}
            </h3>
            {showProgress && (
              <HudBadge variant="outline" className="mt-2 text-[10px]">
                {currentStep + 1} / {steps.length}
              </HudBadge>
            )}
          </div>
          <HudButton
            variant="ghost"
            size="icon"
            onClick={handleSkip}
            className="h-6 w-6"
          >
            <X className="h-3 w-3" />
          </HudButton>
        </div>

        {/* Content */}
        <div className="text-foreground/80 mb-4 text-sm">{step.content}</div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-2">
          <HudButton
            variant="ghost"
            size="sm"
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="h-7"
          >
            <ChevronLeft className="h-3 w-3" />
            Previous
          </HudButton>

          <HudButton
            variant="outline"
            size="sm"
            onClick={handleNext}
            className="h-7"
          >
            {currentStep === steps.length - 1 ? "Finish" : "Next"}
            {currentStep < steps.length - 1 && (
              <ChevronRight className="h-3 w-3" />
            )}
          </HudButton>
        </div>
      </div>
    </>
  )
}
