import { ArrowRightIcon, Loader2Icon, SendIcon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"

export function ButtonDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2 md:flex-row">
        <HudButton>HudButton</HudButton>
        <HudButton variant="outline">Outline</HudButton>
        <HudButton variant="ghost">Ghost</HudButton>
        <HudButton variant="destructive">Destructive</HudButton>
        <HudButton variant="secondary">Secondary</HudButton>
        <HudButton variant="link">Link</HudButton>
        <HudButton variant="outline">
          <SendIcon /> Send
        </HudButton>
        <HudButton variant="outline">
          Learn More <ArrowRightIcon />
        </HudButton>
        <HudButton disabled variant="outline">
          <Loader2Icon className="animate-spin" />
          Please wait
        </HudButton>
      </div>
      <div className="flex flex-wrap items-center gap-2 md:flex-row">
        <HudButton size="sm">Small</HudButton>
        <HudButton variant="outline" size="sm">
          Outline
        </HudButton>
        <HudButton variant="ghost" size="sm">
          Ghost
        </HudButton>
        <HudButton variant="destructive" size="sm">
          Destructive
        </HudButton>
        <HudButton variant="secondary" size="sm">
          Secondary
        </HudButton>
        <HudButton variant="link" size="sm">
          Link
        </HudButton>
        <HudButton variant="outline" size="sm">
          <SendIcon /> Send
        </HudButton>
        <HudButton variant="outline" size="sm">
          Learn More <ArrowRightIcon />
        </HudButton>
        <HudButton disabled size="sm" variant="outline">
          <Loader2Icon className="animate-spin" />
          Please wait
        </HudButton>
      </div>
      <div className="flex flex-wrap items-center gap-2 md:flex-row">
        <HudButton size="lg">Large</HudButton>
        <HudButton variant="outline" size="lg">
          Outline
        </HudButton>
        <HudButton variant="ghost" size="lg">
          Ghost
        </HudButton>
        <HudButton variant="destructive" size="lg">
          Destructive
        </HudButton>
        <HudButton variant="secondary" size="lg">
          Secondary
        </HudButton>
        <HudButton variant="link" size="lg">
          Link
        </HudButton>
        <HudButton variant="outline" size="lg">
          <SendIcon /> Send
        </HudButton>
        <HudButton variant="outline" size="lg">
          Learn More <ArrowRightIcon />
        </HudButton>
        <HudButton disabled size="lg" variant="outline">
          <Loader2Icon className="animate-spin" />
          Please wait
        </HudButton>
      </div>
    </div>
  )
}
