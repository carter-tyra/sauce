"use client"

import * as React from "react"
import {
  ArchiveIcon,
  ArrowLeftIcon,
  CalendarPlusIcon,
  ClockIcon,
  ListFilterPlusIcon,
  MailCheckIcon,
  MoreHorizontalIcon,
  TagIcon,
  Trash2Icon,
} from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudButtonGroup } from "@/registry/sauce/ui/hud-button-group"
import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuGroup,
  HudDropdownMenuItem,
  HudDropdownMenuRadioGroup,
  HudDropdownMenuRadioItem,
  HudDropdownMenuSeparator,
  HudDropdownMenuSub,
  HudDropdownMenuSubContent,
  HudDropdownMenuSubTrigger,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"

export function ButtonGroupDemo() {
  const [label, setLabel] = React.useState("personal")

  return (
    <HudButtonGroup>
      <HudButtonGroup className="hidden sm:flex">
        <HudButton variant="outline" size="icon" aria-label="Go Back" className="text-[10px] font-mono uppercase">
          <ArrowLeftIcon />
        </HudButton>
      </HudButtonGroup>
      <HudButtonGroup>
        <HudButton variant="outline" size="sm" className="text-[10px] font-mono uppercase tracking-[-0.03em]">
          Archive
        </HudButton>
        <HudButton variant="outline" size="sm" className="text-[10px] font-mono uppercase tracking-[-0.03em]">
          Report
        </HudButton>
      </HudButtonGroup>
      <HudButtonGroup>
        <HudButton variant="outline" size="sm" className="text-[10px] font-mono uppercase tracking-[-0.03em]">
          Snooze
        </HudButton>
        <HudDropdownMenu>
          <HudDropdownMenuTrigger asChild>
            <HudButton variant="outline" size="icon" aria-label="More Options" className="text-[10px] font-mono uppercase">
              <MoreHorizontalIcon />
            </HudButton>
          </HudDropdownMenuTrigger>
          <HudDropdownMenuContent align="end" className="w-48">
            <HudDropdownMenuGroup>
              <HudDropdownMenuItem className="text-xs font-mono uppercase leading-1 tracking-[-0.03em]">
                <MailCheckIcon className="size-2" />
                Mark as Read
              </HudDropdownMenuItem>
              <HudDropdownMenuItem className="text-xs font-mono uppercase leading-1 tracking-[-0.03em]">
                <ArchiveIcon className="size-2" />
                Archive
              </HudDropdownMenuItem>
            </HudDropdownMenuGroup>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuGroup>
              <HudDropdownMenuItem className="text-xs font-mono uppercase leading-1 tracking-[-0.03em]">
                <ClockIcon className="size-2" />
                Snooze
              </HudDropdownMenuItem>
              <HudDropdownMenuItem className="text-xs font-mono uppercase tracking-[-0.03em]">
                <CalendarPlusIcon className="size-2" />
                Add to Calendar
              </HudDropdownMenuItem>
              <HudDropdownMenuItem className="text-xs font-mono uppercase tracking-[-0.03em]">
                <ListFilterPlusIcon className="size-2" />
                Add to List
              </HudDropdownMenuItem>
              <HudDropdownMenuSub>
                <HudDropdownMenuSubTrigger className="text-xs font-mono uppercase tracking-[-0.03em]">
                  <TagIcon className="size-2" />
                  Label As...
                </HudDropdownMenuSubTrigger>
                <HudDropdownMenuSubContent className="text-xs font-mono uppercase tracking-[-0.03em]">
                  <HudDropdownMenuRadioGroup
                    value={label}
                    onValueChange={setLabel}
                  >
                    <HudDropdownMenuRadioItem value="personal" className="text-xs font-mono uppercase tracking-[-0.03em]">
                      Personal
                    </HudDropdownMenuRadioItem>
                    <HudDropdownMenuRadioItem value="work" className="text-xs font-mono uppercase tracking-[-0.03em]">
                      Work
                    </HudDropdownMenuRadioItem>
                    <HudDropdownMenuRadioItem value="other" className="text-xs font-mono uppercase tracking-[-0.03em]">
                      Other
                    </HudDropdownMenuRadioItem>
                  </HudDropdownMenuRadioGroup>
                </HudDropdownMenuSubContent>
              </HudDropdownMenuSub>
            </HudDropdownMenuGroup>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuGroup>
              <HudDropdownMenuItem variant="destructive" className="text-xs font-mono uppercase tracking-[-0.03em]">
                <Trash2Icon className="size-2 text-destructive tracking-[-0.03em] text-xs" />
                Trash
              </HudDropdownMenuItem>
            </HudDropdownMenuGroup>
          </HudDropdownMenuContent>
        </HudDropdownMenu>
      </HudButtonGroup>
    </HudButtonGroup>
  )
}