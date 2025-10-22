"use client"

import {
  Task,
  TaskContent,
  TaskItem,
  TaskTrigger,
} from "@/registry/sauce/ui/hud-ai-task"

export default function AiTaskDemo() {
  return (
    <Task>
      <TaskTrigger title="System Diagnostic" className="font-sauce border" />
      <TaskContent>
        <TaskItem className="font-sauce">✓ Check CPU usage</TaskItem>
        <TaskItem className="font-sauce">✓ Analyze memory allocation</TaskItem>
        <TaskItem className="font-sauce">⋯ Review network traffic</TaskItem>
      </TaskContent>
    </Task>
  )
}
