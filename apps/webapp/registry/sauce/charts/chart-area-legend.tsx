"use client"

import { TrendingUp } from "lucide-react"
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
  HudChartLegend,
  HudChartLegendContent,
  HudChartTooltip,
  HudChartTooltipContent,
} from "@/registry/sauce/ui/hud-chart"

export const description = "An area chart with a legend"

const hudChartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
]

const hudChartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--chart-2)",
  },
} satisfies HudChartConfig

export function HudChartAreaLegend() {
  return (
    <HudCard>
      <HudCardHeader>
        <HudCardTitle className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
          Area Chart - Legend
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
              content={<HudChartTooltipContent indicator="line" />}
            />
            <Area
              dataKey="mobile"
              type="natural"
              fill="var(--color-mobile)"
              fillOpacity={0.4}
              stroke="var(--color-mobile)"
              stackId="a"
            />
            <Area
              dataKey="desktop"
              type="natural"
              fill="var(--color-desktop)"
              fillOpacity={0.4}
              stroke="var(--color-desktop)"
              stackId="a"
            />
            <HudChartLegend
              content={
                <HudChartLegendContent className="text-foreground-secondary font-mono text-[11px] tracking-[-0.03em] uppercase" />
              }
            />
          </AreaChart>
        </HudChartContainer>
      </HudCardContent>
      <HudCardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 leading-none font-medium">
              Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
            </div>
            <div className="text-muted-foreground flex items-center gap-2 leading-none">
              January - June 2024
            </div>
          </div>
        </div>
      </HudCardFooter>
    </HudCard>
  )
}
