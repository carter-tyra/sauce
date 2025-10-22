"use client"

import { Suggestion, Suggestions } from "@/registry/sauce/ui/hud-ai-suggestion"

export default function AiSuggestionDemo() {
  return (
    <Suggestions className="h-[200px]">
      <div className="flex flex-wrap gap-2 p-4">
        <Suggestion suggestion="Show system status" />
        <Suggestion suggestion="Run diagnostics" />
        <Suggestion suggestion="Check performance metrics" />
        <Suggestion suggestion="View error logs" />
      </div>
    </Suggestions>
  )
}
