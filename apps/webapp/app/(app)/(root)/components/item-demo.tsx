import { BadgeCheckIcon, ChevronRightIcon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/registry/sauce/ui/hud-item"

export function ItemDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Item variant="outline">
        <ItemContent>
          <ItemTitle className="text-primary/90 font-mono tracking-[-0.03em] text-xs">Two-factor authentication</ItemTitle>
          <ItemDescription className="text-pretty xl:hidden 2xl:block text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
            Verify via email or phone number.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <HudButton size="sm" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border">Enable</HudButton>
        </ItemActions>
      </Item>
      <Item variant="outline" size="sm" asChild>
        <a href="#">
          <ItemMedia>
            <BadgeCheckIcon className="size-5 text-primary/90 font-mono tracking-[-0.03em] text-xs" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">Your profile has been<span className="text-primary">verified.</span></ItemTitle>
          </ItemContent>
          <ItemActions>
            <ChevronRightIcon className="size-4 text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
          </ItemActions>
        </a>
      </Item>
    </div>
  )
}