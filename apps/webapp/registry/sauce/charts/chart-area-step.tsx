"use client"

import { Activity, TrendingUp } from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import {
  HudCard,
  HudCardContent,
  HudCardDescription,
  HudCardFooter,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"
import {
  HudChartConfig,
  HudChartContainer,
  HudChartTooltip,
  HudChartTooltipContent,
} from "@/registry/sauce/ui/hud-chart"

export const description = "A step area chart"

const hudChartData = [
  { month: "January", desktop: 186 },
  { month: "February", desktop: 305 },
  { month: "March", desktop: 237 },
  { month: "April", desktop: 73 },
  { month: "May", desktop: 209 },
  { month: "June", desktop: 214 },
]

const hudChartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
    icon: Activity,
  },
} satisfies HudChartConfig

export function HudChartAreaStep() {
  return (
    <HudCard>
      <HudCardHeader>
        <HudCardTitle className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
          Area Chart - Step
        </HudCardTitle>
        <HudCardDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase">
          Showing total visitors for the last 6 months
        </HudCardDescription>
      </HudCardHeader>
      <HudCardContent>
        <HudChartContainer config={hudChartConfig}>
          <AreaChart
            accessibilityLayer
            data={hudChartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <HudChartTooltip
              cursor={false}
              content={
                <HudChartTooltipContent
                  className="text-foreground-secondary font-mono text-[11px] tracking-[-0.03em] uppercase"
                  hideLabel
                />
              }
            />
            <Area
              dataKey="desktop"
              type="step"
              fill="var(--color-desktop)"
              fillOpacity={0.4}
              stroke="var(--color-desktop)"
            />
          </AreaChart>
        </HudChartContainer>
      </HudCardContent>
      <HudCardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 leading-none font-medium">
              Trending up by 5.2% this month{" "}
              <TrendingUp className="text-foreground-secondary h-4 w-4 font-mono text-[11px] tracking-[-0.03em] uppercase" />
            </div>
            <div className="text-foreground-secondary flex items-center gap-2 font-mono text-[11px] leading-none tracking-[-0.03em] uppercase">
              January - June 2024
            </div>
          </div>
        </div>
      </HudCardFooter>
    </HudCard>
  )
}
