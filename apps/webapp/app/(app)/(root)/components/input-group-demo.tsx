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

export function InputGroupDemo() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <HudInputGroup>
        <HudInputGroupInput placeholder="Search..." />
        <HudInputGroupAddon>
          <Search />
        </HudInputGroupAddon>
        <HudInputGroupAddon align="inline-end">12 results</HudInputGroupAddon>
      </HudInputGroup>
      <HudInputGroup>
        <HudInputGroupInput placeholder="example.com" className="!pl-1" />
        <HudInputGroupAddon>
          <HudInputGroupText>https://</HudInputGroupText>
        </HudInputGroupAddon>
        <HudInputGroupAddon align="inline-end">
          <HudTooltip>
            <HudTooltipTrigger asChild>
              <HudInputGroupButton
                size="icon-xs"
                aria-label="Info"
              >
                <IconInfoCircle />
              </HudInputGroupButton>
            </HudTooltipTrigger>
            <HudTooltipContent>This is content in a tooltip.</HudTooltipContent>
          </HudTooltip>
        </HudInputGroupAddon>
      </HudInputGroup>
      <HudInputGroup>
        <HudInputGroupTextarea placeholder="Ask, Search or Chat..." />
        <HudInputGroupAddon align="block-end">
          <HudInputGroupButton
            variant="outline"
            size="icon-xs"
            aria-label="Add"
          >
            <IconPlus />
          </HudInputGroupButton>
          <HudDropdownMenu>
            <HudDropdownMenuTrigger asChild>
              <HudInputGroupButton variant="ghost">Auto</HudInputGroupButton>
            </HudDropdownMenuTrigger>
            <HudDropdownMenuContent
              side="top"
              align="start"
              className="[--radius:0.95rem]"
            >
              <HudDropdownMenuItem>Auto</HudDropdownMenuItem>
              <HudDropdownMenuItem>Agent</HudDropdownMenuItem>
              <HudDropdownMenuItem>Manual</HudDropdownMenuItem>
            </HudDropdownMenuContent>
          </HudDropdownMenu>
          <HudInputGroupText className="ml-auto">52% used</HudInputGroupText>
          <HudSeparator orientation="vertical" className="!h-4" />
          <HudInputGroupButton
            variant="default"
            size="icon-xs"
          >
            <ArrowUpIcon />
            <span className="sr-only">Send</span>
          </HudInputGroupButton>
        </HudInputGroupAddon>
      </HudInputGroup>
      <HudInputGroup>
        <HudInputGroupInput placeholder="@shadcn" />
        <HudInputGroupAddon align="inline-end">
          <div className="bg-primary text-foreground flex size-4 items-center justify-center">
            <IconCheck className="size-3 text-white" />
          </div>
        </HudInputGroupAddon>
      </HudInputGroup>
    </div>
  )
}