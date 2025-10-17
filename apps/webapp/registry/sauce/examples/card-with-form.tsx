import * as React from "react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCard,
  HudCardContent,
  HudCardDescription,
  HudCardFooter,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudSelect,
  HudSelectContent,
  HudSelectItem,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"

export default function CardWithForm() {
  return (
    <HudCard className="w-[350px]">
      <HudCardHeader>
        <HudCardTitle>Create project</HudCardTitle>
        <HudCardDescription>Deploy your new project in one-click.</HudCardDescription>
      </HudCardHeader>
      <HudCardContent>
        <form>
          <div className="grid w-full items-center gap-6">
            <div className="flex flex-col gap-3">
              <HudLabel htmlFor="name">Name</HudLabel>
              <HudInput id="name" placeholder="Name of your project" />
            </div>
            <div className="flex flex-col gap-3">
              <HudLabel htmlFor="framework">Framework</HudLabel>
              <HudSelect>
                <HudSelectTrigger id="framework" className="w-full">
                  <HudSelectValue placeholder="HudSelect" />
                </HudSelectTrigger>
                <HudSelectContent position="popper">
                  <HudSelectItem value="next">Next.js</HudSelectItem>
                  <HudSelectItem value="sveltekit">SvelteKit</HudSelectItem>
                  <HudSelectItem value="astro">Astro</HudSelectItem>
                  <HudSelectItem value="nuxt">Nuxt.js</HudSelectItem>
                </HudSelectContent>
              </HudSelect>
            </div>
          </div>
        </form>
      </HudCardContent>
      <HudCardFooter className="flex justify-between">
        <HudButton variant="outline">Cancel</HudButton>
        <HudButton>Deploy</HudButton>
      </HudCardFooter>
    </HudCard>
  )
}
