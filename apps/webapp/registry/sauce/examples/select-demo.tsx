import * as React from "react"

import {
  HudSelect,
  HudSelectContent,
  HudSelectGroup,
  HudSelectItem,
  HudSelectLabel,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"

export default function SelectDemo() {
  return (
    <HudSelect>
      <HudSelectTrigger className="text-foreground-secondary border-border w-[180px] border font-mono text-xs tracking-[-0.03em]">
        <HudSelectValue
          placeholder="Select a fruit"
          className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
        />
      </HudSelectTrigger>
      <HudSelectContent>
        <HudSelectGroup>
          <HudSelectLabel className="text-primary/90 font-mono text-xs tracking-[-0.03em]">
            Fruits
          </HudSelectLabel>
          <HudSelectItem
            value="apple"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Apple
          </HudSelectItem>
          <HudSelectItem
            value="banana"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Banana
          </HudSelectItem>
          <HudSelectItem
            value="blueberry"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Blueberry
          </HudSelectItem>
          <HudSelectItem
            value="grapes"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Grapes
          </HudSelectItem>
          <HudSelectItem
            value="pineapple"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Pineapple
          </HudSelectItem>
        </HudSelectGroup>
      </HudSelectContent>
    </HudSelect>
  )
}
