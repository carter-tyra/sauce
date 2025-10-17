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

export function DrawerDemo() {
  return (
    <div className="flex flex-wrap items-start gap-4">
      <DrawerBottom />
      <DrawerScrollableContent />
      <DrawerDirections />
    </div>
  )
}

function DrawerBottom() {
  const [goal, setGoal] = React.useState(350)

  const onClick = React.useCallback((adjustment: number) => {
    setGoal((prevGoal) => Math.max(200, Math.min(400, prevGoal + adjustment)))
  }, [])

  return (
    <HudDrawer>
      <HudDrawerTrigger asChild>
        <HudButton variant="outline">Open Drawer</HudButton>
      </HudDrawerTrigger>
      <HudDrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <HudDrawerHeader>
            <HudDrawerTitle>Move Goal</HudDrawerTitle>
            <HudDrawerDescription>Set your daily activity goal.</HudDrawerDescription>
          </HudDrawerHeader>
          <div className="p-4 pb-0">
            <div className="flex items-center justify-center space-x-2">
              <HudButton
                variant="outline"
                size="icon"
                className="h-8 w-8 shrink-0 "
                onClick={() => onClick(-10)}
                disabled={goal <= 200}
              >
                <Minus />
                <span className="sr-only">Decrease</span>
              </HudButton>
              <div className="flex-1 text-center">
                <div className="text-7xl font-bold tracking-tighter">
                  {goal}
                </div>
                <div className="text-muted-foreground text-[0.70rem] uppercase">
                  Calories/day
                </div>
              </div>
              <HudButton
                variant="outline"
                size="icon"
                className="h-8 w-8 shrink-0 "
                onClick={() => onClick(10)}
                disabled={goal >= 400}
              >
                <Plus />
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
                        fill: "var(--primary)",
                        opacity: 0.9,
                      } as React.CSSProperties
                    }
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <HudDrawerFooter>
            <HudButton>Submit</HudButton>
            <HudDrawerClose asChild>
              <HudButton variant="outline">Cancel</HudButton>
            </HudDrawerClose>
          </HudDrawerFooter>
        </div>
      </HudDrawerContent>
    </HudDrawer>
  )
}

function DrawerScrollableContent() {
  return (
    <HudDrawer direction="right">
      <HudDrawerTrigger asChild>
        <HudButton variant="outline">Scrollable Content</HudButton>
      </HudDrawerTrigger>
      <HudDrawerContent>
        <HudDrawerHeader>
          <HudDrawerTitle>Move Goal</HudDrawerTitle>
          <HudDrawerDescription>Set your daily activity goal.</HudDrawerDescription>
        </HudDrawerHeader>
        <div className="overflow-y-auto px-4 text-sm">
          <h4 className="mb-4 text-lg leading-none font-medium">Lorem Ipsum</h4>
          {Array.from({ length: 10 }).map((_, index) => (
            <p key={index} className="mb-4 leading-normal">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          ))}
        </div>
        <HudDrawerFooter>
          <HudButton>Submit</HudButton>
          <HudDrawerClose asChild>
            <HudButton variant="outline">Cancel</HudButton>
          </HudDrawerClose>
        </HudDrawerFooter>
      </HudDrawerContent>
    </HudDrawer>
  )
}

const directions = ["top", "right", "bottom", "left"] as const

function DrawerDirections() {
  return (
    <>
      {directions.map((direction) => (
        <HudDrawer key={direction} direction={direction}>
          <HudDrawerTrigger asChild>
            <HudButton variant="outline" className="capitalize">
              {direction}
            </HudButton>
          </HudDrawerTrigger>
          <HudDrawerContent>
            <HudDrawerHeader>
              <HudDrawerTitle>Move Goal</HudDrawerTitle>
              <HudDrawerDescription>
                Set your daily activity goal.
              </HudDrawerDescription>
            </HudDrawerHeader>
            <div className="overflow-y-auto px-4 text-sm">
              {Array.from({ length: 10 }).map((_, index) => (
                <p key={index} className="mb-4 leading-normal">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                  irure dolor in reprehenderit in voluptate velit esse cillum
                  dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                  cupidatat non proident, sunt in culpa qui officia deserunt
                  mollit anim id est laborum.
                </p>
              ))}
            </div>
            <HudDrawerFooter>
              <HudButton>Submit</HudButton>
              <HudDrawerClose asChild>
                <HudButton variant="outline">Cancel</HudButton>
              </HudDrawerClose>
            </HudDrawerFooter>
          </HudDrawerContent>
        </HudDrawer>
      ))}
    </>
  )
}
