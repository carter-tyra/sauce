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
              className="group/collapsible"
            >
              <HudSidebarGroupLabel
                asChild
                className="group/label text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground w-full text-sm"
              >
                <HudCollapsibleTrigger>
                  {calendar.name}{" "}
                  <ChevronRight className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                </HudCollapsibleTrigger>
              </HudSidebarGroupLabel>
              <HudCollapsibleContent>
                <HudSidebarGroupContent>
                  <HudSidebarMenu>
                    {calendar.items.map((item, index) => (
                      <HudSidebarMenuItem key={item}>
                        <HudSidebarMenuButton>
                          <div
                            data-active={index < 2}
                            className="group/calendar-item border-sidebar-border text-sidebar-primary-foreground data-[active=true]:border-sidebar-primary data-[active=true]:bg-sidebar-primary flex aspect-square size-4 shrink-0 items-center justify-center  border"
                          >
                            <Check className="hidden size-3 group-data-[active=true]/calendar-item:block" />
                          </div>
                          {item}
                        </HudSidebarMenuButton>
                      </HudSidebarMenuItem>
                    ))}
                  </HudSidebarMenu>
                </HudSidebarGroupContent>
              </HudCollapsibleContent>
            </HudCollapsible>
          </HudSidebarGroup>
          <HudSidebarSeparator className="mx-0" />
        </React.Fragment>
      ))}
    </>
  )
}
