"use client"

import {
  HudInlineCitation,
  HudInlineCitationCard,
  HudInlineCitationCardBody,
  HudInlineCitationCardTrigger,
  HudInlineCitationSource,
  HudInlineCitationText,
} from "@/registry/sauce/ui/hud-ai-inline-citation"

export default function AiInlineCitationDemo() {
  return (
    <p className="text-sm">
      <HudInlineCitationText>
        The system shows optimal performance
      </HudInlineCitationText>
      <HudInlineCitation>
        <HudInlineCitationCard>
          <HudInlineCitationCardTrigger sources={["1", "2"]}>
            [1,2]
          </HudInlineCitationCardTrigger>
          <HudInlineCitationCardBody>
            <HudInlineCitationSource
              title="Performance Metrics"
              url="#"
              description="System diagnostic report"
            />
          </HudInlineCitationCardBody>
        </HudInlineCitationCard>
      </HudInlineCitation>
      <HudInlineCitationText>
        {" "}
        with all services running normally.
      </HudInlineCitationText>
    </p>
  )
}
