"use client"

import * as React from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

export interface HudAiStreamingTextProps {
  text: string
  speed?: number
  onComplete?: () => void
  showCursor?: boolean
  className?: string
}

export function HudAiStreamingText({
  text,
  speed = 30,
  onComplete,
  showCursor = true,
  className,
}: HudAiStreamingTextProps) {
  const [displayedText, setDisplayedText] = React.useState("")
  const [isComplete, setIsComplete] = React.useState(false)

  React.useEffect(() => {
    setDisplayedText("")
    setIsComplete(false)
    let currentIndex = 0

    const interval = setInterval(() => {
      if (currentIndex < text.length) {
        setDisplayedText(text.slice(0, currentIndex + 1))
        currentIndex++
      } else {
        setIsComplete(true)
        clearInterval(interval)
        onComplete?.()
      }
    }, speed)

    return () => clearInterval(interval)
  }, [text, speed, onComplete])

  return (
    <div className={cn("text-hud-text font-mono", className)}>
      {displayedText}
      {showCursor && !isComplete && (
        <motion.span
          className="bg-hud-accent ml-0.5 inline-block h-4 w-2"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Number.POSITIVE_INFINITY }}
        />
      )}
    </div>
  )
}
