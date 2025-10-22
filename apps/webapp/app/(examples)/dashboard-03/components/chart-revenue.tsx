"use client"

import { TrendingUp } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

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

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 346, mobile: 140 },
  { month: "July", desktop: 321, mobile: 275 },
  { month: "August", desktop: 132, mobile: 95 },
  { month: "September", desktop: 189, mobile: 225 },
  { month: "October", desktop: 302, mobile: 248 },
  { month: "November", desktop: 342, mobile: 285 },
  { month: "December", desktop: 328, mobile: 290 },
]

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--chart-2)",
  },
} satisfies HudChartConfig

export function ChartRevenue() {
  return (
    <HudCard>
      <HudCardHeader>
        <HudCardDescription>January - June 2024</HudCardDescription>
        <HudCardTitle className="text-3xl font-bold tracking-tight">
          $45,231.89
        </HudCardTitle>
      </HudCardHeader>
      <HudCardContent>
        <HudChartContainer config={chartConfig} className="aspect-[3/1]">
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: -16,
              right: 0,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.toLocaleString()}
              domain={[0, "dataMax"]}
            />
            <HudChartTooltip
              cursor={false}
              content={<HudChartTooltipContent hideIndicator />}
            />
            <Bar
              dataKey="desktop"
              fill="var(--color-desktop)"
              radius={[0, 0, 4, 4]}
              stackId={1}
            />
            <Bar
              dataKey="mobile"
              fill="var(--color-mobile)"
              radius={[4, 4, 0, 0]}
              stackId={1}
            />
          </BarChart>
        </HudChartContainer>
      </HudCardContent>
      <HudCardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 leading-none text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] uppercase">
          Trending up by 5.2% this month <TrendingUp className="h-4 w-4 text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] uppercase" />
        </div>
        <div className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] uppercase leading-none">
          Showing total visitors for the last 6 months
        </div>
      </HudCardFooter>
    </HudCard>
  )
}