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
          <HudTabsTrigger value="account">Account</HudTabsTrigger>
          <HudTabsTrigger value="password">Password</HudTabsTrigger>
        </HudTabsList>
        <HudTabsContent value="account">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle>Account</HudCardTitle>
              <HudCardDescription>
                Make changes to your account here. Click save when you&apos;re
                done.
              </HudCardDescription>
            </HudCardHeader>
            <HudCardContent className="grid gap-6">
              <div className="grid gap-3">
                <HudLabel htmlFor="tabs-demo-name">Name</HudLabel>
                <HudInput id="tabs-demo-name" defaultValue="Pedro Duarte" />
              </div>
              <div className="grid gap-3">
                <HudLabel htmlFor="tabs-demo-username">Username</HudLabel>
                <HudInput id="tabs-demo-username" defaultValue="@peduarte" />
              </div>
            </HudCardContent>
            <HudCardFooter>
              <HudButton>Save changes</HudButton>
            </HudCardFooter>
          </HudCard>
        </HudTabsContent>
        <HudTabsContent value="password">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle>Password</HudCardTitle>
              <HudCardDescription>
                Change your password here. After saving, you&apos;ll be logged
                out.
              </HudCardDescription>
            </HudCardHeader>
            <HudCardContent className="grid gap-6">
              <div className="grid gap-3">
                <HudLabel htmlFor="tabs-demo-current">Current password</HudLabel>
                <HudInput id="tabs-demo-current" type="password" />
              </div>
              <div className="grid gap-3">
                <HudLabel htmlFor="tabs-demo-new">New password</HudLabel>
                <HudInput id="tabs-demo-new" type="password" />
              </div>
            </HudCardContent>
            <HudCardFooter>
              <HudButton>Save password</HudButton>
            </HudCardFooter>
          </HudCard>
        </HudTabsContent>
      </HudTabs>
    </div>
  )
}
