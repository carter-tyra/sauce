"use client"

import {
  PromptInput,
  PromptInputBody,
  PromptInputProvider,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
} from "@/registry/sauce/ui/hud-ai-prompt-input"

export default function AiPromptInputDemo() {
  const handleSubmit = (message: { text?: string; files?: any[] }) => {
    console.log("Submitted:", message)
  }

  return (
    <PromptInputProvider>
      <PromptInput onSubmit={handleSubmit} className="w-full">
        <PromptInputBody>
          <PromptInputTextarea placeholder="Ask AI anything..." />
          <PromptInputToolbar>
            <PromptInputSubmit />
          </PromptInputToolbar>
        </PromptInputBody>
      </PromptInput>
    </PromptInputProvider>
  )
}
