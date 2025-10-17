import * as React from "react"
import {
  ChartBarIcon,
  ChartLineIcon,
  ChartPieIcon,
  CircleDashed,
} from "lucide-react"

import {
  HudSelect,
  HudSelectContent,
  HudSelectGroup,
  HudSelectItem,
  HudSelectLabel,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"

export function SelectDemo() {
  return (
    <div className="flex flex-wrap items-start gap-4">
      <HudSelect>
        <HudSelectTrigger className="w-[180px]">
          <HudSelectValue placeholder="HudSelect a fruit" />
        </HudSelectTrigger>
        <HudSelectContent>
          <HudSelectGroup>
            <HudSelectLabel>Fruits</HudSelectLabel>
            <HudSelectItem value="apple">Apple</HudSelectItem>
            <HudSelectItem value="banana">Banana</HudSelectItem>
            <HudSelectItem value="blueberry">Blueberry</HudSelectItem>
            <HudSelectItem value="grapes" disabled>
              Grapes
            </HudSelectItem>
            <HudSelectItem value="pineapple">Pineapple</HudSelectItem>
          </HudSelectGroup>
        </HudSelectContent>
      </HudSelect>
      <HudSelect>
        <HudSelectTrigger className="w-[180px]">
          <HudSelectValue placeholder="Large List" />
        </HudSelectTrigger>
        <HudSelectContent>
          {Array.from({ length: 100 }).map((_, i) => (
            <HudSelectItem key={i} value={`item-${i}`}>
              Item {i}
            </HudSelectItem>
          ))}
        </HudSelectContent>
      </HudSelect>
      <HudSelect disabled>
        <HudSelectTrigger className="w-[180px]">
          <HudSelectValue placeholder="Disabled" />
        </HudSelectTrigger>
        <HudSelectContent>
          <HudSelectItem value="apple">Apple</HudSelectItem>
          <HudSelectItem value="banana">Banana</HudSelectItem>
          <HudSelectItem value="blueberry">Blueberry</HudSelectItem>
          <HudSelectItem value="grapes" disabled>
            Grapes
          </HudSelectItem>
          <HudSelectItem value="pineapple">Pineapple</HudSelectItem>
        </HudSelectContent>
      </HudSelect>
      <HudSelect>
        <HudSelectTrigger className="w-[180px]">
          <HudSelectValue
            placeholder={
              <>
                <CircleDashed className="text-muted-foreground" />
                With Icon
              </>
            }
          />
        </HudSelectTrigger>
        <HudSelectContent>
          <HudSelectItem value="line">
            <ChartLineIcon />
            Line
          </HudSelectItem>
          <HudSelectItem value="bar">
            <ChartBarIcon />
            Bar
          </HudSelectItem>
          <HudSelectItem value="pie">
            <ChartPieIcon />
            Pie
          </HudSelectItem>
        </HudSelectContent>
      </HudSelect>
    </div>
  )
}
