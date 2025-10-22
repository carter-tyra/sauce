"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface TerminalLine {
  type: "input" | "output" | "error" | "success"
  content: string
  timestamp?: string
}

interface HudTerminalProps extends React.HTMLAttributes<HTMLDivElement> {
  lines?: TerminalLine[]
  prompt?: string
  onCommand?: (command: string) => void
  maxLines?: number
  showTimestamp?: boolean
}

const HudTerminal = React.forwardRef<HTMLDivElement, HudTerminalProps>(
  (
    {
      className,
      lines = [],
      prompt = "root@system:~$",
      onCommand,
      maxLines = 100,
      showTimestamp = true,
      ...props
    },
    ref
  ) => {
    const [history, setHistory] = React.useState<TerminalLine[]>(() => lines)
    const [input, setInput] = React.useState("")
    const scrollRef = React.useRef<HTMLDivElement>(null)
    const inputRef = React.useRef<HTMLInputElement>(null)
    const [currentTimestamp, setCurrentTimestamp] = React.useState<
      string | null
    >(null)

    React.useEffect(() => {
      setHistory(lines)
    }, [lines])

    React.useEffect(() => {
      if (!showTimestamp) return

      const updateTimestamp = () => {
        setCurrentTimestamp(
          new Date().toLocaleTimeString("en-US", { hour12: false })
        )
      }

      updateTimestamp()
      const interval = window.setInterval(updateTimestamp, 1000)
      return () => window.clearInterval(interval)
    }, [showTimestamp])

    React.useEffect(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight
      }
    }, [history])

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault()
      if (!input.trim()) return

      const timestamp = new Date().toLocaleTimeString("en-US", {
        hour12: false,
      })
      const newLine: TerminalLine = {
        type: "input",
        content: input,
        timestamp,
      }

      setHistory((prev) => [...prev.slice(-maxLines + 1), newLine])

      if (onCommand) {
        onCommand(input)
      }

      setInput("")
    }

    const getLineColor = (type: TerminalLine["type"]) => {
      switch (type) {
        case "error":
          return "text-destructive"
        case "success":
          return "text-success"
        case "input":
          return "text-foreground"
        case "output":
          return "text-muted-foreground"
        default:
          return "text-foreground"
      }
    }

    return (
      <div
        ref={ref}
        className={cn(
          "border-border bg-background hud-corner-tl hud-corner-tr hud-corner-bl hud-corner-br relative border font-mono text-sm",
          className
        )}
        onClick={() => inputRef.current?.focus()}
        {...props}
      >
        <div className="hud-scanline pointer-events-none absolute inset-0 opacity-30" />

        <div
          ref={scrollRef}
          className="h-[400px] space-y-1 overflow-y-auto p-4"
        >
          {history.map((line, i) => (
            <div key={i} className={cn("flex gap-2", getLineColor(line.type))}>
              {showTimestamp && line.timestamp && (
                <span className="text-muted-foreground shrink-0">
                  [{line.timestamp}]
                </span>
              )}
              {line.type === "input" && (
                <span className="text-hud-accent shrink-0">{prompt}</span>
              )}
              <span className="break-all">{line.content}</span>
            </div>
          ))}

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            {showTimestamp && currentTimestamp && (
              <span className="text-muted-foreground shrink-0">
                [{currentTimestamp}]
              </span>
            )}
            <span className="text-hud-accent shrink-0">{prompt}</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="text-foreground flex-1 bg-transparent outline-none"
              autoFocus
            />
            <span className="animate-pulse">▊</span>
          </form>
        </div>
      </div>
    )
  }
)
HudTerminal.displayName = "HudTerminal"

export { HudTerminal, type TerminalLine }
