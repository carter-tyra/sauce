import { AppWindowIcon, CodeIcon } from "lucide-react"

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
  HudTabs,
  HudTabsContent,
  HudTabsList,
  HudTabsTrigger,
} from "@/registry/sauce/ui/hud-tabs"

export default function TabsDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <HudTabs defaultValue="account">
        <HudTabsList>
          <HudTabsTrigger
            value="account"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Account
          </HudTabsTrigger>
          <HudTabsTrigger
            value="password"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Password
          </HudTabsTrigger>
        </HudTabsList>
        <HudTabsContent value="account">
          <HudCard className="border-border rounded-none border">
            <HudCardHeader>
              <HudCardTitle className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
                Account
              </HudCardTitle>
              <HudCardDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Make changes to your account here. Click save when you&apos;re
                done.
              </HudCardDescription>
            </HudCardHeader>
            <HudCardContent className="grid gap-6">
              <div className="grid gap-3">
                <HudLabel
                  htmlFor="tabs-demo-name"
                  className="text-primary/70 text-xs tracking-[-0.03em]"
                >
                  Name
                </HudLabel>
                <HudInput
                  id="tabs-demo-name"
                  defaultValue="Pedro Duarte"
                  className="text-foreground-secondary placeholder:text-foreground-secondary font-mono text-xs tracking-[-0.03em] placeholder:text-xs"
                />
              </div>
              <div className="grid gap-3">
                <HudLabel
                  htmlFor="tabs-demo-username"
                  className="text-primary/70 text-xs tracking-[-0.03em]"
                >
                  Username
                </HudLabel>
                <HudInput
                  id="tabs-demo-username"
                  defaultValue="@peduarte"
                  className="text-foreground-secondary placeholder:text-foreground-secondary font-mono text-xs tracking-[-0.03em] placeholder:text-xs"
                />
              </div>
            </HudCardContent>
            <HudCardFooter>
              <HudButton
                variant="hologram"
                className="text-foreground-secondary border-border w-full border font-mono text-xs tracking-[-0.03em]"
              >
                Save changes
              </HudButton>
            </HudCardFooter>
          </HudCard>
        </HudTabsContent>
        <HudTabsContent value="password">
          <HudCard className="border-border rounded-none border">
            <HudCardHeader>
              <HudCardTitle className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
                Password
              </HudCardTitle>
              <HudCardDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Change your password here. After saving, you&apos;ll be logged
                out.
              </HudCardDescription>
            </HudCardHeader>
            <HudCardContent className="grid gap-6">
              <div className="grid gap-3">
                <HudLabel
                  htmlFor="tabs-demo-current"
                  className="text-primary/70 text-xs tracking-[-0.03em]"
                >
                  Current password
                </HudLabel>
                <HudInput
                  id="tabs-demo-current"
                  type="password"
                  className="text-foreground-secondary placeholder:text-foreground-secondary font-mono text-xs tracking-[-0.03em] placeholder:text-xs"
                />
              </div>
              <div className="grid gap-3">
                <HudLabel
                  htmlFor="tabs-demo-new"
                  className="text-primary/70 text-xs tracking-[-0.03em]"
                >
                  New password
                </HudLabel>
                <HudInput
                  id="tabs-demo-new"
                  type="password"
                  className="text-foreground-secondary placeholder:text-foreground-secondary font-mono text-xs tracking-[-0.03em] placeholder:text-xs"
                />
              </div>
            </HudCardContent>
            <HudCardFooter>
              <HudButton
                variant="hologram"
                className="text-foreground-secondary border-border w-full border font-mono text-xs tracking-[-0.03em]"
              >
                Save password
              </HudButton>
            </HudCardFooter>
          </HudCard>
        </HudTabsContent>
      </HudTabs>
    </div>
  )
}
