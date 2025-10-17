"use client"

import { TrendingUp } from "lucide-react"
import { Pie, PieChart } from "recharts"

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

export const description = "A pie chart with a custom label"

const hudChartData = [
  { browser: "chrome", visitors: 275, fill: "var(--color-chrome)" },
  { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
  { browser: "firefox", visitors: 187, fill: "var(--color-firefox)" },
  { browser: "edge", visitors: 173, fill: "var(--color-edge)" },
  { browser: "other", visitors: 90, fill: "var(--color-other)" },
]

const hudChartConfig = {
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

export function HudChartPieLabelCustom() {
  return (
    <HudCard className="flex flex-col">
      <HudCardHeader className="items-center pb-0">
        <HudCardTitle>Pie Chart - Custom Label</HudCardTitle>
        <HudCardDescription>January - June 2024</HudCardDescription>
      </HudCardHeader>
      <HudCardContent className="flex-1 pb-0">
        <HudChartContainer
          config={hudChartConfig}
          className="mx-auto aspect-square max-h-[250px] px-0"
        >
          <PieChart>
            <HudChartTooltip
              content={<HudChartTooltipContent nameKey="visitors" hideLabel />}
            />
            <Pie
              data={hudChartData}
              dataKey="visitors"
              labelLine={false}
              label={({ payload, ...props }) => {
                return (
                  <text
                    cx={props.cx}
                    cy={props.cy}
                    x={props.x}
                    y={props.y}
                    textAnchor={props.textAnchor}
                    dominantBaseline={props.dominantBaseline}
                    fill="hsla(var(--foreground))"
                  >
                    {payload.visitors}
                  </text>
                )
              }}
              nameKey="browser"
            />
          </PieChart>
        </HudChartContainer>
      </HudCardContent>
      <HudCardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 leading-none font-medium">
          Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-muted-foreground leading-none">
          Showing total visitors for the last 6 months
        </div>
      </HudCardFooter>
    </HudCard>
  )
}
