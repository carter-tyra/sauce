import * as React from "react"
import { Check, ChevronRight } from "lucide-react"

import {
  HudCollapsible,
  HudCollapsibleContent,
  HudCollapsibleTrigger,
} from "@/registry/sauce/ui/hud-collapsible"
import {
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarGroupLabel,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  HudSidebarSeparator,
} from "@/registry/sauce/ui/hud-sidebar-two"

export function Calendars({
  calendars,
}: {
  calendars: {
    name: string
    items: string[]
  }[]
}) {
  return (
    <>
      {calendars.map((calendar, index) => (
        <React.Fragment key={calendar.name}>
          <HudSidebarGroup key={calendar.name} className="py-0">
            <HudCollapsible
              defaultOpen={index === 0}
              className="group/collapsible text-foreground-secondary text-xs"
            >
              <HudSidebarGroupLabel
                asChild
                className="group/label text-foreground-secondary hover:bg-sidebar-accent hover:text-sidebar-accent-foreground w-full font-mono text-xs tracking-[-0.03em]"
              >
                <HudCollapsibleTrigger className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  {calendar.name}{" "}
                  <ChevronRight className="text-foreground-secondary ml-auto text-xs tracking-[-0.03em] transition-transform group-data-[state=open]/collapsible:rotate-90" />
                </HudCollapsibleTrigger>
              </HudSidebarGroupLabel>
              <HudCollapsibleContent>
                <HudSidebarGroupContent>
                  <HudSidebarMenu>
                    {calendar.items.map((item, index) => (
                      <HudSidebarMenuItem
                        key={item}
                        className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                      >
                        <HudSidebarMenuButton className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                          <div
                            data-active={index < 2}
                            className="group/calendar-item border-sidebar-border data-[active=true]:border-sidebar-primary data-[active=true]:bg-sidebar-primary text-foreground-secondary flex aspect-square size-4 shrink-0 items-center justify-center border font-mono text-xs tracking-[-0.03em]"
                          >
                            <Check className="text-foreground-secondary hidden size-3 text-xs tracking-[-0.03em] group-data-[active=true]/calendar-item:block" />
                          </div>
                          <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                            {item}
                          </span>
                        </HudSidebarMenuButton>
                      </HudSidebarMenuItem>
                    ))}
                  </HudSidebarMenu>
                </HudSidebarGroupContent>
              </HudCollapsibleContent>
            </HudCollapsible>
          </HudSidebarGroup>
          <HudSidebarSeparator className="text-foreground-secondary mx-0 text-xs tracking-[-0.03em]" />
        </React.Fragment>
      ))}
    </>
  )
}
