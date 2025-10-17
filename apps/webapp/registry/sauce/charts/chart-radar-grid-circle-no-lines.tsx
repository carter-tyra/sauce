"use client"

import { TrendingUp } from "lucide-react"
import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts"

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

export const description = "A radar chart with a grid and circle fill"

const chartData = [
  { month: "January", desktop: 186 },
  { month: "February", desktop: 305 },
  { month: "March", desktop: 237 },
  { month: "April", desktop: 203 },
  { month: "May", desktop: 209 },
  { month: "June", desktop: 214 },
]

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
} satisfies HudChartConfig

export function HudChartRadarGridCircleNoLines() {
  return (
    <HudCard>
      <HudCardHeader className="items-center pb-4">
        <HudCardTitle>Radar Chart - Grid Circle - No lines</HudCardTitle>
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
              content={<HudChartTooltipContent hideLabel />}
            />
            <PolarGrid gridType="circle" radialLines={false} />
            <PolarAngleAxis dataKey="month" />
            <Radar
              dataKey="desktop"
              fill="var(--color-desktop)"
              fillOpacity={0.6}
              dot={{
                r: 4,
                fillOpacity: 1,
              }}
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
