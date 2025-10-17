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
        <HudCardTitle className="text-sm">Subscribe to our newsletter</HudCardTitle>
        <HudCardDescription>
          Opt-in to receive updates and news about the sidebar.
        </HudCardDescription>
      </HudCardHeader>
      <HudCardContent className="px-4">
        <form>
          <div className="grid gap-2.5">
            <HudSidebarInput type="email" placeholder="Email" />
            <HudButton
              className="bg-sidebar-primary text-sidebar-primary-foreground w-full shadow-none"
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
