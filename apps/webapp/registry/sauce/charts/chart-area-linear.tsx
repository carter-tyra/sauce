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
  HudChartTooltip,
  HudChartTooltipContent,
} from "@/registry/sauce/ui/hud-chart"

export const description = "A linear area chart"

const chartData = [
  { month: "January", desktop: 186 },
  { month: "February", desktop: 305 },
  { month: "March", desktop: 237 },
  { month: "April", desktop: 73 },
  { month: "May", desktop: 209 },
  { month: "June", desktop: 214 },
]

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
} satisfies HudChartConfig

export function HudChartAreaLinear() {
  return (
    <HudCard>
      <HudCardHeader>
        <HudCardTitle className="font-mono">Area Chart - Linear</HudCardTitle>
        <HudCardDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          Showing total visitors for the last 6 months
        </HudCardDescription>
      </HudCardHeader>
      <HudCardContent>
        <HudChartContainer config={chartConfig}>
          <AreaChart
            accessibilityLayer
            data={chartData}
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
                  indicator="dot"
                  hideLabel
                  className="font-mono text-xs tracking-[-0.03em]"
                />
              }
            />
            <Area
              dataKey="desktop"
              type="linear"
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
            <div className="text-foreground-secondary flex items-center gap-2 font-mono text-xs leading-none tracking-[-0.03em]">
              Trending up by 5.2% this month{" "}
              <TrendingUp className="text-foreground-secondary size-4 h-4 w-4" />
            </div>
            <div className="text-foreground-secondary flex items-center gap-2 font-mono text-xs leading-none tracking-[-0.03em]">
              January - June 2024
            </div>
          </div>
        </div>
      </HudCardFooter>
    </HudCard>
  )
}
