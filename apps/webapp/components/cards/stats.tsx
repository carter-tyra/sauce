"use client"

import { Area, AreaChart, Line, LineChart } from "recharts"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCard,
  HudCardAction,
  HudCardContent,
  HudCardDescription,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"
import { HudChartConfig, HudChartContainer } from "@/registry/sauce/ui/hud-chart"

const data = [
  {
    revenue: 10400,
    subscription: 40,
  },
  {
    revenue: 14405,
    subscription: 90,
  },
  {
    revenue: 9400,
    subscription: 200,
  },
  {
    revenue: 8200,
    subscription: 278,
  },
  {
    revenue: 7000,
    subscription: 89,
  },
  {
    revenue: 9600,
    subscription: 239,
  },
  {
    revenue: 11244,
    subscription: 78,
  },
  {
    revenue: 26475,
    subscription: 89,
  },
]

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "var(--primary)",
  },
  subscription: {
    label: "Subscriptions",
    color: "var(--primary)",
  },
} satisfies HudChartConfig

export function CardsStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
      <HudCard>
        <HudCardHeader>
          <HudCardDescription className="text-[12px] font-brut-bold uppercase -tracking-wide pb-1">Total Revenue</HudCardDescription>
          <HudCardTitle className="text-2xl font-brut-bold tracking-wider">$15,231.89</HudCardTitle>
          <HudCardDescription className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary">+20.1% from last month</HudCardDescription>
        </HudCardHeader>
        <HudCardContent className="pb-0">
          <HudChartContainer config={chartConfig} className="h-[80px] w-full">
            <LineChart
              data={data}
              margin={{
                top: 5,
                right: 10,
                left: 10,
                bottom: 0,
              }}
            >
              <Line
                type="monotone"
                strokeWidth={2}
                dataKey="revenue"
                stroke="var(--color-revenue)"
                activeDot={{
                  r: 6,
                }}
              />
            </LineChart>
          </HudChartContainer>
        </HudCardContent>
      </HudCard>
      <HudCard className="pb-0 lg:hidden xl:flex">
        <HudCardHeader>
          <HudCardDescription className="text-[12px] font-brut-bold uppercase -tracking-wide pb-1">Subscriptions</HudCardDescription>
          <HudCardTitle className="text-3xl font-brut-bold tracking-wider">+2,350</HudCardTitle>
          <HudCardDescription className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary">+180.1% from last month</HudCardDescription>
          <HudCardAction>
            <HudButton variant="ghost" size="sm" className="text-[10px] font-mono uppercase tracking-[-0.03em] text-foreground-secondary">
              View More
            </HudButton>
          </HudCardAction>
        </HudCardHeader>
        <HudCardContent className="mt-auto max-h-[124px] flex-1 p-0">
          <HudChartContainer config={chartConfig} className="size-full">
            <AreaChart
              data={data}
              margin={{
                left: 0,
                right: 0,
              }}
            >
              <Area
                dataKey="subscription"
                fill="var(--color-subscription)"
                fillOpacity={0.05}
                stroke="var(--color-subscription)"
                strokeWidth={2}
                type="monotone"
              />
            </AreaChart>
          </HudChartContainer>
        </HudCardContent>
      </HudCard>
    </div>
  )
}
