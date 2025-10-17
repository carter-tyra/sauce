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
        <HudButton variant="outline" size="icon-sm" aria-label="Go Back" className="text-[10px] font-mono uppercase">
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
            <HudButton variant="outline" size="icon-sm" aria-label="More Options" className="text-[10px] font-mono uppercase">
              <MoreHorizontalIcon />
            </HudButton>
          </HudDropdownMenuTrigger>
          <HudDropdownMenuContent align="end" className="w-48">
            <HudDropdownMenuGroup>
              <HudDropdownMenuItem className="text-[11px] font-mono uppercase leading-1">
                <MailCheckIcon className="size-2" />
                Mark as Read
              </HudDropdownMenuItem>
              <HudDropdownMenuItem className="text-[11px] font-mono uppercase leading-1">
                <ArchiveIcon className="size-2" />
                Archive
              </HudDropdownMenuItem>
            </HudDropdownMenuGroup>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuGroup>
              <HudDropdownMenuItem className="text-[11px] font-mono uppercase leading-1">
                <ClockIcon className="size-2" />
                Snooze
              </HudDropdownMenuItem>
              <HudDropdownMenuItem className="text-[11px] font-mono uppercase">
                <CalendarPlusIcon className="size-2" />
                Add to Calendar
              </HudDropdownMenuItem>
              <HudDropdownMenuItem className="text-[11px] font-mono uppercase">
                <ListFilterPlusIcon className="size-2" />
                Add to List
              </HudDropdownMenuItem>
              <HudDropdownMenuSub>
                <HudDropdownMenuSubTrigger className="text-[11px] font-mono uppercase">
                  <TagIcon className="size-2" />
                  Label As...
                </HudDropdownMenuSubTrigger>
                <HudDropdownMenuSubContent className="text-[11px] font-mono uppercase">
                  <HudDropdownMenuRadioGroup
                    value={label}
                    onValueChange={setLabel}
                  >
                    <HudDropdownMenuRadioItem value="personal" className="text-[11px] font-mono uppercase">
                      Personal
                    </HudDropdownMenuRadioItem>
                    <HudDropdownMenuRadioItem value="work" className="text-[11px] font-mono uppercase">
                      Work
                    </HudDropdownMenuRadioItem>
                    <HudDropdownMenuRadioItem value="other" className="text-[11px] font-mono uppercase">
                      Other
                    </HudDropdownMenuRadioItem>
                  </HudDropdownMenuRadioGroup>
                </HudDropdownMenuSubContent>
              </HudDropdownMenuSub>
            </HudDropdownMenuGroup>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuGroup>
              <HudDropdownMenuItem variant="destructive" className="text-[11px] font-mono uppercase">
                <Trash2Icon className="size-2" />
                Trash
              </HudDropdownMenuItem>
            </HudDropdownMenuGroup>
          </HudDropdownMenuContent>
        </HudDropdownMenu>
      </HudButtonGroup>
    </HudButtonGroup>
  )
}