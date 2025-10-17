"use client"

import { TrendingUp } from "lucide-react"
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
} from "recharts"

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

export const description = "A radar chart with a radius axis"

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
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

export function HudChartRadarRadius() {
  return (
    <HudCard>
      <HudCardHeader className="items-center pb-4">
        <HudCardTitle>Radar Chart - Radius Axis</HudCardTitle>
        <HudCardDescription>
          Showing total visitors for the last 6 months
        </HudCardDescription>
      </HudCardHeader>
      <HudCardContent className="pb-0">
        <HudChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <RadarChart data={chartData}>
            <HudChartTooltip
              cursor={false}
              content={
                <HudChartTooltipContent indicator="line" labelKey="month" />
              }
            />
            <PolarGrid />
            <Radar
              dataKey="desktop"
              fill="var(--color-desktop)"
              fillOpacity={0.6}
            />
            <Radar dataKey="mobile" fill="var(--color-mobile)" />
            <PolarRadiusAxis
              angle={60}
              stroke="hsla(var(--foreground))"
              orientation="middle"
              axisLine={false}
            />
          </RadarChart>
        </HudChartContainer>
      </HudCardContent>
      <HudCardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 leading-none font-medium">
          Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-muted-foreground flex items-center gap-2 leading-none">
          January - June 2024
        </div>
      </HudCardFooter>
    </HudCard>
  )
}
