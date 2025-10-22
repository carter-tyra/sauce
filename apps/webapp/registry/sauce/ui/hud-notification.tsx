"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { AlertTriangle, CheckCircle, Info, X, XCircle } from "lucide-react"

import { cn } from "@/lib/utils"

const notificationVariants = cva(
  "fixed z-50 font-mono border-2 p-4 transition-all duration-300 pointer-events-auto",
  {
    variants: {
      variant: {
        default: "bg-background border-border text-white backdrop-blur-sm",
        info: "bg-black/90 border-blue-500/50 text-blue-400 backdrop-blur-sm",
        success:
          "bg-black/90 border-green-500/50 text-green-400 backdrop-blur-sm",
        warning:
          "bg-black/90 border-yellow-500/50 text-yellow-400 backdrop-blur-sm",
        error: "bg-black/90 border-red-500/50 text-red-400 backdrop-blur-sm",
      },
      position: {
        "top-left": "top-4 left-4",
        "top-center": "top-4 left-1/2 -translate-x-1/2",
        "top-right": "top-4 right-4",
        "bottom-left": "bottom-4 left-4",
        "bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
        "bottom-right": "bottom-4 right-4",
      },
    },
    defaultVariants: {
      variant: "default",
      position: "top-right",
    },
  }
)

export interface HudNotificationProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof notificationVariants> {
  title?: string
  description?: string
  icon?: React.ReactNode
  duration?: number
  onClose?: () => void
}

const HudNotification = React.forwardRef<HTMLDivElement, HudNotificationProps>(
  (
    {
      className,
      variant,
      position,
      title,
      description,
      icon,
      duration = 5000,
      onClose,
      children,
      ...props
    },
    ref
  ) => {
    const [visible, setVisible] = React.useState(true)

    React.useEffect(() => {
      if (duration > 0) {
        const timer = setTimeout(() => {
          setVisible(false)
          onClose?.()
        }, duration)
        return () => clearTimeout(timer)
      }
    }, [duration, onClose])

    const defaultIcons = {
      default: <Info className="h-5 w-5" />,
      info: <Info className="h-5 w-5" />,
      success: <CheckCircle className="h-5 w-5" />,
      warning: <AlertTriangle className="h-5 w-5" />,
      error: <XCircle className="h-5 w-5" />,
    }

    const handleClose = () => {
      setVisible(false)
      onClose?.()
    }

    if (!visible) return null

    return (
      <div
        ref={ref}
        role="alert"
        className={cn(
          notificationVariants({ variant, position }),
          "hud-corners w-80 max-w-[calc(100vw-2rem)]",
          className
        )}
        {...props}
      >
        <div className="flex gap-3">
          {(icon || variant) && (
            <div className="mt-0.5 flex-shrink-0">
              {icon || defaultIcons[variant || "default"]}
            </div>
          )}
          <div className="flex-1 space-y-1">
            {title && (
              <div className="text-sm font-bold tracking-wider uppercase">
                {title}
              </div>
            )}
            {description && (
              <div className="text-xs opacity-80">{description}</div>
            )}
            {children && <div className="text-xs">{children}</div>}
          </div>
          <button
            onClick={handleClose}
            className="flex-shrink-0 opacity-50 transition-opacity hover:opacity-100"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    )
  }
)
HudNotification.displayName = "HudNotification"

export { HudNotification, notificationVariants }
