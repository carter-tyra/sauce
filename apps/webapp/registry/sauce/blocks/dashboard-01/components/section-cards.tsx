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
      <HudCard className="@container/hud-card">
        <HudCardHeader>
          <HudCardDescription className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary uppercase">Total Revenue</HudCardDescription>
          <HudCardTitle className="text-2xl font-brut-bold tabular-nums @[250px]/card:text-3xl text-foreground-primary">
            $1,250.00
          </HudCardTitle>
          <HudCardAction>
            <HudBadge variant="outline" className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary uppercase">
              <IconTrendingUp className="text-foreground-secondary size-4" />
              +12.5%
            </HudBadge>
          </HudCardAction>
        </HudCardHeader>
        <HudCardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary uppercase">
            Trending up this month <IconTrendingUp className="size-4 text-foreground-secondary" />
          </div>
          <div className="text-foreground-secondary text-[10px] font-mono tracking-[-0.03em]">
            Visitors for the last 6 months
          </div>
        </HudCardFooter>
      </HudCard>
      <HudCard className="@container/hud-card">
        <HudCardHeader>
          <HudCardDescription className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary uppercase">New Customers</HudCardDescription>
          <HudCardTitle className="text-2xl font-brut-bold tabular-nums @[250px]/card:text-3xl text-foreground-primary">
            1,234
          </HudCardTitle>
          <HudCardAction>
            <HudBadge variant="outline" className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary uppercase">
              <IconTrendingDown className="text-foreground-secondary size-4" />
              -20%
            </HudBadge>
          </HudCardAction>
        </HudCardHeader>
        <HudCardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary uppercase">
            Down 20% this period <IconTrendingDown className="size-4 text-foreground-secondary" />
          </div>
          <div className="text-foreground-secondary text-[10px] font-mono tracking-[-0.03em]">
            Acquisition needs attention
          </div>
        </HudCardFooter>
      </HudCard>
      <HudCard className="@container/hud-card">
        <HudCardHeader>
          <HudCardDescription className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary uppercase">Active Accounts</HudCardDescription>
          <HudCardTitle className="text-2xl font-brut-bold tabular-nums @[250px]/card:text-3xl text-foreground-primary">
            45,678
          </HudCardTitle>
          <HudCardAction>
            <HudBadge variant="outline" className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary uppercase">
              <IconTrendingUp className="text-foreground-secondary size-4" />
              +12.5%
            </HudBadge>
          </HudCardAction>
        </HudCardHeader>
        <HudCardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary uppercase">
            Strong user retention <IconTrendingUp className="size-4 text-foreground-secondary" />
          </div>
          <div className="text-foreground-secondary text-[10px] font-mono tracking-[-0.03em]">Engagement exceed targets</div>
        </HudCardFooter>
      </HudCard>
      <HudCard className="@container/hud-card">
        <HudCardHeader>
          <HudCardDescription className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary uppercase">Growth Rate</HudCardDescription>
          <HudCardTitle className="text-2xl font-brut-bold tabular-nums @[250px]/card:text-3xl text-foreground-primary">
            4.5%
          </HudCardTitle>
          <HudCardAction>
            <HudBadge variant="outline" className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary uppercase">
              <IconTrendingUp className="text-foreground-secondary size-4" />
              +4.5%
            </HudBadge>
          </HudCardAction>
        </HudCardHeader>
        <HudCardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary uppercase">
            Steady performance increase <IconTrendingUp className="size-4 text-foreground-secondary" />
          </div>
          <div className="text-foreground-secondary text-[10px] font-mono tracking-[-0.03em]">Meets growth projections</div>
        </HudCardFooter>
      </HudCard>
    </div>
  )
}
