"use client"

import {
  Reasoning,
  ReasoningContent,
  ReasoningTrigger,
} from "@/registry/sauce/ui/hud-ai-reasoning"

export default function AiReasoningDemo() {
  return (
    <Reasoning isStreaming={false} duration={1250}>
      <ReasoningTrigger />
      <ReasoningContent>
        Based on the system metrics, I analyzed the CPU usage patterns over the
        last hour. The spike at 14:30 correlates with the batch processing job,
        which is expected behavior. Memory usage remains within normal
        parameters.
      </ReasoningContent>
    </Reasoning>
  )
}
