"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudGlitchTextProps extends React.HTMLAttributes<HTMLDivElement> {
  text: string
  intensity?: "low" | "medium" | "high"
  trigger?: "hover" | "always" | "once"
  duration?: number
}

export function HudGlitchText({
  className,
  text,
  intensity = "medium",
  trigger = "hover",
  duration = 1000,
  ...props
}: HudGlitchTextProps) {
  const [isGlitching, setIsGlitching] = React.useState(trigger === "always")
  const [displayText, setDisplayText] = React.useState(text)

  const glitchChars = "!@#$%^&*()_+-=[]{}|;:,.<>?0123456789"

  React.useEffect(() => {
    if (trigger === "once") {
      setIsGlitching(true)
      setTimeout(() => setIsGlitching(false), duration)
    }
  }, [trigger, duration])

  React.useEffect(() => {
    if (!isGlitching) {
      setDisplayText(text)
      return
    }

    const steps = intensity === "low" ? 3 : intensity === "medium" ? 5 : 8
    let step = 0

    const interval = setInterval(() => {
      if (step >= steps) {
        setDisplayText(text)
        if (trigger !== "always") {
          setIsGlitching(false)
        }
        clearInterval(interval)
        return
      }

      const glitched = text
        .split("")
        .map((char) => {
          if (Math.random() > 0.7) {
            return glitchChars[Math.floor(Math.random() * glitchChars.length)]
          }
          return char
        })
        .join("")

      setDisplayText(glitched)
      step++
    }, 50)

    return () => clearInterval(interval)
  }, [isGlitching, text, intensity, trigger])

  return (
    <div
      className={cn("relative inline-block font-mono", className)}
      onMouseEnter={() => trigger === "hover" && setIsGlitching(true)}
      onMouseLeave={() => trigger === "hover" && setIsGlitching(false)}
      {...props}
    >
      {/* Main text */}
      <span className="relative z-10">{displayText}</span>

      {/* Glitch layers */}
      {isGlitching && (
        <>
          <span
            className="absolute inset-0 text-red-500 opacity-70"
            style={{
              transform: "translate(-2px, 0)",
              clipPath: "polygon(0 0, 100% 0, 100% 45%, 0 45%)",
            }}
          >
            {displayText}
          </span>
          <span
            className="absolute inset-0 text-blue-500 opacity-70"
            style={{
              transform: "translate(2px, 0)",
              clipPath: "polygon(0 55%, 100% 55%, 100% 100%, 0 100%)",
            }}
          >
            {displayText}
          </span>
        </>
      )}
    </div>
  )
}
