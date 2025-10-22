import { Copy, Download, Share } from "lucide-react"

import { Action, Actions } from "@/registry/sauce/ui/hud-ai-actions"

export default function AiActionsDemo() {
  return (
    <Actions>
      <Action tooltip="Copy" label="Copy">
        <Copy className="h-4 w-4" />
      </Action>
      <Action tooltip="Download" label="Download">
        <Download className="h-4 w-4" />
      </Action>
      <Action tooltip="Share" label="Share">
        <Share className="h-4 w-4" />
      </Action>
    </Actions>
  )
}
