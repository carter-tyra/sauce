"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export interface HudChatInputProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "onSubmit"> {
  onSubmit?: (message: string) => void
  corners?: boolean
  glow?: boolean
  loading?: boolean
}

const HudChatInput = React.forwardRef<HTMLTextAreaElement, HudChatInputProps>(
  (
    {
      className,
      onSubmit,
      corners = true,
      glow = false,
      loading = false,
      ...props
    },
    ref
  ) => {
    const [value, setValue] = React.useState("")
    const textareaRef = React.useRef<HTMLTextAreaElement>(null)

    React.useImperativeHandle(ref, () => textareaRef.current!)

    const handleSubmit = () => {
      if (value.trim() && !loading) {
        onSubmit?.(value.trim())
        setValue("")
        if (textareaRef.current) {
          textareaRef.current.style.height = "auto"
        }
      }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault()
        handleSubmit()
      }
    }

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setValue(e.target.value)
      // Auto-resize
      e.target.style.height = "auto"
      e.target.style.height = `${e.target.scrollHeight}px`
    }

    return (
      <div className={cn("relative flex items-end gap-2", className)}>
        <div className="relative flex-1">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            disabled={loading}
            className={cn(
              "max-h-[200px] min-h-[48px] w-full resize-none",
              "border-hud-border bg-hud-bg border-2 px-4 py-3 pr-12",
              "text-hud-text placeholder:text-hud-text-muted font-mono text-sm",
              "focus-visible:border-hud-accent focus-visible:outline-none",
              "disabled:cursor-not-allowed disabled:opacity-50",
              "transition-colors duration-200",
              corners && "hud-corners",
              glow && "focus-visible:shadow-[0_0_10px_rgba(255,255,255,0.2)]"
            )}
            placeholder="Type a message..."
            {...props}
          />

          {/* Send Button */}
          <button
            onClick={handleSubmit}
            disabled={!value.trim() || loading}
            className={cn(
              "absolute right-2 bottom-2 h-8 w-8",
              "flex items-center justify-center",
              "border-hud-border bg-hud-bg border-2",
              "text-hud-text hover:text-hud-accent hover:border-hud-accent",
              "disabled:cursor-not-allowed disabled:opacity-50",
              "transition-all duration-200"
            )}
          >
            {loading ? (
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="animate-spin"
              >
                <circle
                  cx="8"
                  cy="8"
                  r="6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="8 4"
                />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M2 8L14 2L8 14L6 9L2 8Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="miter"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
    )
  }
)
HudChatInput.displayName = "HudChatInput"

export { HudChatInput }
