"use client"

import { CheckCircle, Lightbulb, Search } from "lucide-react"

import {
  HudChainOfThought,
  HudChainOfThoughtContent,
  HudChainOfThoughtHeader,
  HudChainOfThoughtStep,
} from "@/registry/sauce/ui/hud-ai-chain-of-thought"

export default function AiChainOfThoughtDemo() {
  return (
    <HudChainOfThought defaultOpen>
      <HudChainOfThoughtHeader className="font-sauce" />
      <HudChainOfThoughtContent>
        <HudChainOfThoughtStep
          icon={Search}
          label="Analyzing query"
          description="Understanding user intent"
          status="complete"
          className="font-sauce"
        />
        <HudChainOfThoughtStep
          icon={CheckCircle}
          label="Retrieving data"
          description="Fetching relevant information"
          status="complete"
          className="font-sauce"
        />
        <HudChainOfThoughtStep
          icon={Lightbulb}
          label="Generating response"
          description="Formulating answer"
          status="active"
          className="font-sauce"
        />
      </HudChainOfThoughtContent>
    </HudChainOfThought>
  )
}
