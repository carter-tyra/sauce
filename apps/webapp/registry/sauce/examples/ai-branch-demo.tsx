"use client"

import {
  HudBranch,
  HudBranchMessages,
  HudBranchNext,
  HudBranchPage,
  HudBranchPrevious,
  HudBranchSelector,
} from "@/registry/sauce/ui/hud-ai-branch"
import {
  HudMessage,
  HudMessageContent,
} from "@/registry/sauce/ui/hud-ai-message"

export default function AiBranchDemo() {
  return (
    <HudBranch>
      <HudBranchMessages>
        <HudMessage from="user">
          <HudMessageContent>Show system status</HudMessageContent>
        </HudMessage>
        <HudMessage from="assistant">
          <HudBranchSelector from="assistant">
            <HudBranchPrevious />
            <HudBranchPage />
            <HudBranchNext />
          </HudBranchSelector>
          <HudMessageContent>System is operational</HudMessageContent>
        </HudMessage>
      </HudBranchMessages>
    </HudBranch>
  )
}
