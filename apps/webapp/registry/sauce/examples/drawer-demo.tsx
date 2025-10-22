"use client"

import * as React from "react"
import { Minus, Plus } from "lucide-react"
import { Bar, BarChart, ResponsiveContainer } from "recharts"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDrawer,
  HudDrawerClose,
  HudDrawerContent,
  HudDrawerDescription,
  HudDrawerFooter,
  HudDrawerHeader,
  HudDrawerTitle,
  HudDrawerTrigger,
} from "@/registry/sauce/ui/hud-drawer"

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

export default function DrawerDemo() {
  const [goal, setGoal] = React.useState(350)

  function onClick(adjustment: number) {
    setGoal(Math.max(200, Math.min(400, goal + adjustment)))
  }

  return (
    <HudDrawer>
      <HudDrawerTrigger asChild>
        <HudButton
          variant="outline"
          className="text-foreground-secondary border-border bg-accent border font-mono text-xs uppercase"
        >
          Open Drawer
        </HudButton>
      </HudDrawerTrigger>
      <HudDrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <HudDrawerHeader>
            <HudDrawerTitle className="text-primary/90 font-mono text-sm uppercase">
              Move Goal
            </HudDrawerTitle>
            <HudDrawerDescription className="text-foreground-secondary font-mono text-xs">
              Set your daily activity goal.
            </HudDrawerDescription>
          </HudDrawerHeader>
          <div className="p-4 pb-0">
            <div className="flex items-center justify-center space-x-2">
              <HudButton
                variant="outline"
                size="icon"
                className="text-foreground-secondary border-border bg-accent h-8 w-8 shrink-0 rounded-none border font-mono text-xs uppercase"
                onClick={() => onClick(-10)}
                disabled={goal <= 200}
              >
                <Minus className="text-foreground-secondary" />
                <span className="sr-only">Decrease</span>
              </HudButton>
              <div className="flex-1 text-center">
                <div className="text-primary/90 font-mono text-7xl font-bold tracking-tighter uppercase">
                  {goal}
                </div>
                <div className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase">
                  Calories/day
                </div>
              </div>
              <HudButton
                variant="outline"
                size="icon"
                className="text-foreground-secondary border-border bg-accent h-8 w-8 shrink-0 rounded-none border font-mono text-xs uppercase"
                onClick={() => onClick(10)}
                disabled={goal >= 400}
              >
                <Plus className="text-foreground-secondary" />
                <span className="sr-only">Increase</span>
              </HudButton>
            </div>
            <div className="mt-3 h-[120px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <Bar
                    dataKey="goal"
                    style={
                      {
                        fill: "hsl(var(--primary))",
                        opacity: 0.9,
                      } as React.CSSProperties
                    }
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <HudDrawerFooter>
            <HudButton className="text-foreground-secondary border-border bg-accent border font-mono text-xs uppercase">
              Submit
            </HudButton>
            <HudDrawerClose asChild>
              <HudButton
                variant="outline"
                className="text-foreground-secondary border-border bg-accent border font-mono text-xs uppercase"
              >
                Cancel
              </HudButton>
            </HudDrawerClose>
          </HudDrawerFooter>
        </div>
      </HudDrawerContent>
    </HudDrawer>
  )
}
