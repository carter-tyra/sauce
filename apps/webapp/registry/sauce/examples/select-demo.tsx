import * as React from "react"

import {
  HudSelect,
  HudSelectContent,
  SelectGroup,
  HudSelectItem,
  SelectLabel,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"

export default function SelectDemo() {
  return (
    <HudSelect>
      <HudSelectTrigger className="w-[180px]">
        <HudSelectValue placeholder="HudSelect a fruit" />
      </HudSelectTrigger>
      <HudSelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <HudSelectItem value="apple">Apple</HudSelectItem>
          <HudSelectItem value="banana">Banana</HudSelectItem>
          <HudSelectItem value="blueberry">Blueberry</HudSelectItem>
          <HudSelectItem value="grapes">Grapes</HudSelectItem>
          <HudSelectItem value="pineapple">Pineapple</HudSelectItem>
        </SelectGroup>
      </HudSelectContent>
    </HudSelect>
  )
}
