import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCard,
  HudCardContent,
  HudCardDescription,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"
import { HudSidebarInput } from "@/registry/sauce/ui/hud-sidebar-two"

export function SidebarOptInForm() {
  return (
    <HudCard className="gap-2 py-4 shadow-none">
      <HudCardHeader className="px-4">
        <HudCardTitle className="font-mono text-sm tracking-[-0.03em]">
          Subscribe to our newsletter
        </HudCardTitle>
        <HudCardDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          Opt-in to receive updates and news about the sidebar.
        </HudCardDescription>
      </HudCardHeader>
      <HudCardContent className="px-4">
        <form>
          <div className="grid gap-2.5">
            <HudSidebarInput
              type="email"
              placeholder="Email"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            />
            <HudButton
              className="bg-sidebar-primary text-foreground-secondary hover:text-foreground-primary w-full font-mono text-xs tracking-[-0.03em] shadow-none"
              size="sm"
            >
              Subscribe
            </HudButton>
          </div>
        </form>
      </HudCardContent>
    </HudCard>
  )
}
