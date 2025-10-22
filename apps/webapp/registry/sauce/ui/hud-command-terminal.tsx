"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface TerminalLine {
  type: "command" | "output" | "error" | "success"
  content: string
  timestamp?: Date
}

interface HudCommandTerminalProps extends React.HTMLAttributes<HTMLDivElement> {
  lines?: TerminalLine[]
  prompt?: string
  height?: number
  autoScroll?: boolean
  onCommand?: (command: string) => void
}

export function HudCommandTerminal({
  className,
  lines = [],
  prompt = "$",
  height = 400,
  autoScroll = true,
  onCommand,
  ...props
}: HudCommandTerminalProps) {
  const [input, setInput] = React.useState("")
  const [history, setHistory] = React.useState<TerminalLine[]>(lines)
  const [historyIndex, setHistoryIndex] = React.useState(-1)
  const terminalRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    if (autoScroll && terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [history, autoScroll])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const newLine: TerminalLine = {
      type: "command",
      content: input,
      timestamp: new Date(),
    }

    setHistory([...history, newLine])
    onCommand?.(input)
    setInput("")
    setHistoryIndex(-1)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const commands = history.filter((line) => line.type === "command")

    if (e.key === "ArrowUp") {
      e.preventDefault()
      const newIndex = Math.min(historyIndex + 1, commands.length - 1)
      setHistoryIndex(newIndex)
      if (commands[commands.length - 1 - newIndex]) {
        setInput(commands[commands.length - 1 - newIndex].content)
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      const newIndex = Math.max(historyIndex - 1, -1)
      setHistoryIndex(newIndex)
      if (newIndex === -1) {
        setInput("")
      } else if (commands[commands.length - 1 - newIndex]) {
        setInput(commands[commands.length - 1 - newIndex].content)
      }
    }
  }

  return (
    <div
      className={cn(
        "border-foreground/20 relative overflow-hidden border bg-black font-mono text-sm",
        className
      )}
      style={{ height }}
      onClick={() => inputRef.current?.focus()}
      {...props}
    >
      {/* Header */}
      <div className="border-foreground/20 bg-foreground/5 flex items-center justify-between border-b px-4 py-2">
        <div className="flex gap-2">
          <div className="border-foreground/40 h-3 w-3 rounded-full border" />
          <div className="border-foreground/40 h-3 w-3 rounded-full border" />
          <div className="border-foreground/40 h-3 w-3 rounded-full border" />
        </div>
        <span className="text-foreground/60 text-[10px] tracking-wider uppercase">
          Terminal
        </span>
      </div>

      {/* Content */}
      <div
        ref={terminalRef}
        className="h-[calc(100%-40px)] overflow-y-auto p-4"
      >
        {history.map((line, index) => (
          <div key={index} className="mb-1">
            {line.type === "command" && (
              <div className="flex gap-2">
                <span className="text-green-500">{prompt}</span>
                <span className="text-foreground">{line.content}</span>
              </div>
            )}
            {line.type === "output" && (
              <div className="text-foreground/80">{line.content}</div>
            )}
            {line.type === "error" && (
              <div className="text-red-500">{line.content}</div>
            )}
            {line.type === "success" && (
              <div className="text-green-500">{line.content}</div>
            )}
          </div>
        ))}

        {/* Input line */}
        <form onSubmit={handleSubmit} className="flex gap-2">
          <span className="text-green-500">{prompt}</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="text-foreground flex-1 bg-transparent outline-none"
            autoFocus
          />
          <span className="text-foreground animate-pulse">▊</span>
        </form>
      </div>
    </div>
  )
}
