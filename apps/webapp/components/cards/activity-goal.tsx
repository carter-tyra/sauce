"use client"

import * as React from "react"
import { MinusIcon, PlusIcon } from "lucide-react"
import { Bar, BarChart } from "recharts"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCard,
  HudCardContent,
  HudCardDescription,
  HudCardFooter,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"
import { HudChartConfig, HudChartContainer } from "@/registry/sauce/ui/hud-chart"

const data = [
  {
    goal: 400,
  },
  {
    goal: 300,
  },
  {
    goal: 200,
  },
  {
    goal: 300,
  },
  {
    goal: 200,
  },
  {
    goal: 278,
  },
  {
    goal: 189,
  },
  {
    goal: 239,
  },
  {
    goal: 300,
  },
  {
    goal: 200,
  },
  {
    goal: 278,
  },
  {
    goal: 189,
  },
  {
    goal: 349,
  },
]

const chartConfig = {
  goal: {
    label: "Goal",
    color: "var(--primary)",
  },
} satisfies HudChartConfig

export function CardsActivityGoal() {
  const [goal, setGoal] = React.useState(350)

  function onClick(adjustment: number) {
    setGoal(Math.max(200, Math.min(400, goal + adjustment)))
  }

  return (
    <HudCard className="h-full gap-5">
      <HudCardHeader>
        <HudCardTitle className="text-[12px] font-brut-bold uppercase -tracking-wide pb-1">Move Goal</HudCardTitle>
        <HudCardDescription className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary">Set your daily activity goal.</HudCardDescription>
      </HudCardHeader>
      <HudCardContent className="flex flex-1 flex-col">
        <div className="flex items-center justify-center gap-4">
          <HudButton
            variant="outline"
            size="icon"
            className="size-7 text-[11px] font-mono uppercase tracking-[-0.03em] text-foreground-secondary"
            onClick={() => onClick(-10)}
            disabled={goal <= 200}
          >
            <MinusIcon />
            <span className="sr-only text-[11px] font-mono uppercase tracking-[-0.03em] text-foreground-secondary">Decrease</span>
          </HudButton>
          <div className="text-center">
            <div className="text-4xl font-brut-bold tracking-wider tabular-nums">
              {goal}
            </div>
            <div className="text-muted-foreground text-[11px] font-mono uppercase tracking-[-0.03em]">
              Calories/day
            </div>
          </div>
          <HudButton
            variant="outline"
            size="icon"
            className="size-7 text-[11px] font-mono uppercase tracking-[-0.03em]"
            onClick={() => onClick(10)}
            disabled={goal >= 400}
          >
            <PlusIcon />
            <span className="sr-only text-[11px] font-mono uppercase tracking-[-0.03em] text-foreground-secondary">Increase</span>
          </HudButton>
        </div>
        <div className="flex-1">
          <HudChartContainer
            config={chartConfig}
            className="aspect-auto h-full w-full"
          >
            <BarChart data={data}>
              <Bar dataKey="goal" radius={4} fill="var(--color-goal)" />
            </BarChart>
          </HudChartContainer>
        </div>
      </HudCardContent>
      <HudCardFooter>
        <HudButton className="w-full text-[11px] font-mono uppercase tracking-[-0.03em]" variant="secondary">
          Set Goal
        </HudButton>
      </HudCardFooter>
      </HudCard>
  )
}
