import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react"

import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import {
  HudCard,
  HudCardAction,
  HudCardDescription,
  HudCardFooter,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"

export function SectionCards() {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      <HudCard className="@container/card">
        <HudCardHeader>
          <HudCardDescription>Total Revenue</HudCardDescription>
          <HudCardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            $1,250.00
          </HudCardTitle>
          <HudCardAction>
            <HudBadge variant="outline">
              <IconTrendingUp />
              +12.5%
            </HudBadge>
          </HudCardAction>
        </HudCardHeader>
        <HudCardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Trending up this month <IconTrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Visitors for the last 6 months
          </div>
        </HudCardFooter>
      </HudCard>
      <HudCard className="@container/card">
        <HudCardHeader>
          <HudCardDescription>New Customers</HudCardDescription>
          <HudCardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            1,234
          </HudCardTitle>
          <HudCardAction>
            <HudBadge variant="outline">
              <IconTrendingDown />
              -20%
            </HudBadge>
          </HudCardAction>
        </HudCardHeader>
        <HudCardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Down 20% this period <IconTrendingDown className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Acquisition needs attention
          </div>
        </HudCardFooter>
      </HudCard>
      <HudCard className="@container/card">
        <HudCardHeader>
          <HudCardDescription>Active Accounts</HudCardDescription>
          <HudCardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            45,678
          </HudCardTitle>
          <HudCardAction>
            <HudBadge variant="outline">
              <IconTrendingUp />
              +12.5%
            </HudBadge>
          </HudCardAction>
        </HudCardHeader>
        <HudCardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Strong user retention <IconTrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">Engagement exceed targets</div>
        </HudCardFooter>
      </HudCard>
      <HudCard className="@container/card">
        <HudCardHeader>
          <HudCardDescription>Growth Rate</HudCardDescription>
          <HudCardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            4.5%
          </HudCardTitle>
          <HudCardAction>
            <HudBadge variant="outline">
              <IconTrendingUp />
              +4.5%
            </HudBadge>
          </HudCardAction>
        </HudCardHeader>
        <HudCardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Steady performance increase <IconTrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">Meets growth projections</div>
        </HudCardFooter>
      </HudCard>
    </div>
  )
}