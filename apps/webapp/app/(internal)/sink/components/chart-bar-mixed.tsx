"use client"

import { TrendingUp } from "lucide-react"
import { Bar, BarChart, XAxis, YAxis } from "recharts"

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

export const description = "A mixed bar chart"

const chartData = [
  { browser: "chrome", visitors: 275, fill: "var(--color-chrome)" },
  { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
  { browser: "firefox", visitors: 187, fill: "var(--color-firefox)" },
  { browser: "edge", visitors: 173, fill: "var(--color-edge)" },
  { browser: "other", visitors: 90, fill: "var(--color-other)" },
]

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  chrome: {
    label: "Chrome",
    color: "var(--chart-1)",
  },
  safari: {
    label: "Safari",
    color: "var(--chart-2)",
  },
  firefox: {
    label: "Firefox",
    color: "var(--chart-3)",
  },
  edge: {
    label: "Edge",
    color: "var(--chart-4)",
  },
  other: {
    label: "Other",
    color: "var(--chart-5)",
  },
} satisfies HudChartConfig

export function ChartBarMixed() {
  return (
    <HudCard>
      <HudCardHeader>
        <HudCardTitle className="text-primary/90 font-mono tracking-[-0.03em] text-sm">Bar Chart - Mixed</HudCardTitle>
        <HudCardDescription className="text-xs text-foreground-secondary font-mono tracking-[-0.03em] uppercase">January - June 2024</HudCardDescription>
      </HudCardHeader>
      <HudCardContent>
        <HudChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={chartData}
            layout="vertical"
            margin={{
              left: 0,
            }}
          >
            <YAxis
              dataKey="browser"
              type="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) =>
                chartConfig[value as keyof typeof chartConfig]?.label
              }
            />
            <XAxis dataKey="visitors" type="number" hide />
            <HudChartTooltip
              cursor={false}
              content={<HudChartTooltipContent className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] uppercase" hideLabel />}
            />
            <Bar dataKey="visitors" layout="vertical" radius={5} />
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
