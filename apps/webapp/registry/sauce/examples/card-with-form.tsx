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
    <HudCard className="w-[350px] rounded-none border font-mono text-xs tracking-[-0.03em] shadow-sm">
      <HudCardHeader>
        <HudCardTitle className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
          Create project
        </HudCardTitle>
        <HudCardDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          Deploy your new project in one-click.
        </HudCardDescription>
      </HudCardHeader>
      <HudCardContent>
        <form>
          <div className="grid w-full items-center gap-6">
            <div className="flex flex-col gap-3">
              <HudLabel
                htmlFor="name"
                className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]"
              >
                Name
              </HudLabel>
              <HudInput
                id="name"
                placeholder="Name of your project"
                className="font-mono text-xs tracking-[-0.03em]"
              />
            </div>
            <div className="flex flex-col gap-3">
              <HudLabel
                htmlFor="framework"
                className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]"
              >
                Framework
              </HudLabel>
              <HudSelect>
                <HudSelectTrigger
                  id="framework"
                  className="w-full font-mono text-xs tracking-[-0.03em]"
                >
                  <HudSelectValue
                    placeholder="HudSelect"
                    className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                  />
                </HudSelectTrigger>
                <HudSelectContent position="popper">
                  <HudSelectItem
                    value="next"
                    className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                  >
                    Next.js
                  </HudSelectItem>
                  <HudSelectItem
                    value="sveltekit"
                    className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                  >
                    SvelteKit
                  </HudSelectItem>
                  <HudSelectItem
                    value="astro"
                    className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                  >
                    Astro
                  </HudSelectItem>
                  <HudSelectItem
                    value="nuxt"
                    className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                  >
                    Nuxt.js
                  </HudSelectItem>
                </HudSelectContent>
              </HudSelect>
            </div>
          </div>
        </form>
      </HudCardContent>
      <HudCardFooter className="flex justify-between">
        <HudButton
          variant="outline"
          className="border-border text-foreground-secondary border bg-black/95 font-mono text-xs tracking-[-0.03em] uppercase"
        >
          Cancel
        </HudButton>
        <HudButton className="border-border text-foreground-secondary border bg-black/95 font-mono text-xs tracking-[-0.03em] uppercase">
          Deploy
        </HudButton>
      </HudCardFooter>
    </HudCard>
  )
}
