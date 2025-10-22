import { IconCheck, IconInfoCircle, IconPlus } from "@tabler/icons-react"
import { ArrowUpIcon, Search } from "lucide-react"

import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"
import {
  HudInputGroup,
  HudInputGroupAddon,
  HudInputGroupButton,
  HudInputGroupInput,
  HudInputGroupText,
  HudInputGroupTextarea,
} from "@/registry/sauce/ui/hud-input-group"
import { HudSeparator } from "@/registry/sauce/ui/hud-separator"
import {
  HudTooltip,
  HudTooltipContent,
  HudTooltipTrigger,
} from "@/registry/sauce/ui/hud-tooltip"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"

export function InputGroupDemo() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <HudInputGroup className="border border-border">
        <HudInputGroupInput placeholder="Search..." className="placeholder:text-xs font-mono"/>
        <HudInputGroupAddon>
          <Search className="text-foreground/90"/>
        </HudInputGroupAddon>
        <HudInputGroupAddon align="inline-end" className="font-mono tracking-[-0.03em] text-xs"><HudBadge variant="outline" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95">12 results</HudBadge></HudInputGroupAddon>
      </HudInputGroup>
      <HudInputGroup className="border border-border">
        <HudInputGroupInput placeholder="example.com" className="!pl-1" />
        <HudInputGroupAddon>
          <HudInputGroupText className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">https://</HudInputGroupText>
        </HudInputGroupAddon>
        <HudInputGroupAddon align="inline-end">
          <HudTooltip>
            <HudTooltipTrigger asChild>
              <HudInputGroupButton
                className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
                size="icon-xs"
                aria-label="Info"
              >
                <IconInfoCircle className="text-foreground/90" />
              </HudInputGroupButton>
            </HudTooltipTrigger>
            <HudTooltipContent className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border">This is content in a tooltip.</HudTooltipContent>
          </HudTooltip>
        </HudInputGroupAddon>
      </HudInputGroup>
      <HudInputGroup>
        <HudInputGroupTextarea placeholder="Ask, Search or Chat..." className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border" />
        <HudInputGroupAddon align="block-end">
          <HudInputGroupButton
            variant="outline"
            size="icon-xs"
            aria-label="Add"
            className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
          >
            <IconPlus className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
          </HudInputGroupButton>
          <HudDropdownMenu>
            <HudDropdownMenuTrigger asChild>
              <HudInputGroupButton variant="ghost" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">Auto</HudInputGroupButton>
            </HudDropdownMenuTrigger>
            <HudDropdownMenuContent
              side="top"
              align="start"
              className="[--radius:0.95rem]"
            >
              <HudDropdownMenuItem className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">Auto</HudDropdownMenuItem>
              <HudDropdownMenuItem className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">Agent</HudDropdownMenuItem>
              <HudDropdownMenuItem className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">Manual</HudDropdownMenuItem>
            </HudDropdownMenuContent>
          </HudDropdownMenu>
          <HudInputGroupText className="ml-auto text-foreground-secondary font-mono tracking-[-0.03em] text-xs">52% used</HudInputGroupText>
          <HudSeparator orientation="vertical" className="!h-4" />
          <HudInputGroupButton
            variant="default"
            size="icon-xs"
            className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
          >
            <ArrowUpIcon className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
            <span className="sr-only">Send</span>
          </HudInputGroupButton>
        </HudInputGroupAddon>
      </HudInputGroup>
      <HudInputGroup>
        <HudInputGroupInput placeholder="@sauceui" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border" />
        <HudInputGroupAddon align="inline-end">
          <div className="bg-primary text-foreground flex size-4 items-center justify-center">
            <IconCheck className="size-3 text-primary/90 font-mono tracking-[-0.03em] text-xs" />
          </div>
        </HudInputGroupAddon>
      </HudInputGroup>
    </div>
  )
}