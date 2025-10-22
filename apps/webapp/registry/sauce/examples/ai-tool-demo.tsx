"use client"

import {
  Tool,
  ToolContent,
  ToolHeader,
  ToolInput,
  ToolOutput,
} from "@/registry/sauce/ui/hud-ai-tool"

export default function AiToolDemo() {
  return (
    <Tool>
      <ToolHeader title="System Diagnostic" type="code" state="complete" />
      <ToolContent>
        <ToolInput input={{ query: "Check system status" }} />
        <ToolOutput
          output="All systems operational. CPU: 45%, Memory: 62%"
          errorText={undefined}
        />
      </ToolContent>
    </Tool>
  )
}
