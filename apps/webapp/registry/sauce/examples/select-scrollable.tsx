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

export default function SelectScrollable() {
  return (
    <HudSelect>
      <HudSelectTrigger className="text-foreground-secondary border-border w-[280px] border font-mono text-xs tracking-[-0.03em]">
        <HudSelectValue
          placeholder="Select a timezone"
          className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
        />
      </HudSelectTrigger>
      <HudSelectContent>
        <HudSelectGroup>
          <HudSelectLabel className="text-primary/90 font-mono text-xs tracking-[-0.03em]">
            North America
          </HudSelectLabel>
          <HudSelectItem
            value="est"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Eastern Standard Time (EST)
          </HudSelectItem>
          <HudSelectItem
            value="cst"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Central Standard Time (CST)
          </HudSelectItem>
          <HudSelectItem
            value="mst"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Mountain Standard Time (MST)
          </HudSelectItem>
          <HudSelectItem
            value="pst"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Pacific Standard Time (PST)
          </HudSelectItem>
          <HudSelectItem
            value="akst"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Alaska Standard Time (AKST)
          </HudSelectItem>
          <HudSelectItem
            value="hst"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Hawaii Standard Time (HST)
          </HudSelectItem>
        </HudSelectGroup>
        <HudSelectGroup>
          <HudSelectLabel className="text-primary/90 font-mono text-xs tracking-[-0.03em]">
            Europe & Africa
          </HudSelectLabel>
          <HudSelectItem
            value="gmt"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Greenwich Mean Time (GMT)
          </HudSelectItem>
          <HudSelectItem
            value="cet"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Central European Time (CET)
          </HudSelectItem>
          <HudSelectItem
            value="eet"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Eastern European Time (EET)
          </HudSelectItem>
          <HudSelectItem
            value="west"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Western European Summer Time (WEST)
          </HudSelectItem>
          <HudSelectItem
            value="cat"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Central Africa Time (CAT)
          </HudSelectItem>
          <HudSelectItem
            value="eat"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            East Africa Time (EAT)
          </HudSelectItem>
        </HudSelectGroup>
        <HudSelectGroup>
          <HudSelectLabel className="text-primary/90 font-mono text-xs tracking-[-0.03em]">
            Asia
          </HudSelectLabel>
          <HudSelectItem
            value="msk"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Moscow Time (MSK)
          </HudSelectItem>
          <HudSelectItem
            value="ist"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            India Standard Time (IST)
          </HudSelectItem>
          <HudSelectItem
            value="cst_china"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            China Standard Time (CST)
          </HudSelectItem>
          <HudSelectItem
            value="jst"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Japan Standard Time (JST)
          </HudSelectItem>
          <HudSelectItem
            value="kst"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Korea Standard Time (KST)
          </HudSelectItem>
          <HudSelectItem
            value="ist_indonesia"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Indonesia Central Standard Time (WITA)
          </HudSelectItem>
        </HudSelectGroup>
        <HudSelectGroup>
          <HudSelectLabel className="text-primary/90 font-mono text-xs tracking-[-0.03em]">
            Australia & Pacific
          </HudSelectLabel>
          <HudSelectItem
            value="awst"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Australian Western Standard Time (AWST)
          </HudSelectItem>
          <HudSelectItem
            value="acst"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Australian Central Standard Time (ACST)
          </HudSelectItem>
          <HudSelectItem
            value="aest"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Australian Eastern Standard Time (AEST)
          </HudSelectItem>
          <HudSelectItem
            value="nzst"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            New Zealand Standard Time (NZST)
          </HudSelectItem>
          <HudSelectItem
            value="fjt"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Fiji Time (FJT)
          </HudSelectItem>
        </HudSelectGroup>
        <HudSelectGroup>
          <HudSelectLabel className="text-primary/90 font-mono text-xs tracking-[-0.03em]">
            South America
          </HudSelectLabel>
          <HudSelectItem
            value="art"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Argentina Time (ART)
          </HudSelectItem>
          <HudSelectItem
            value="bot"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Bolivia Time (BOT)
          </HudSelectItem>
          <HudSelectItem
            value="brt"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Brasilia Time (BRT)
          </HudSelectItem>
          <HudSelectItem
            value="clt"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Chile Standard Time (CLT)
          </HudSelectItem>
        </HudSelectGroup>
      </HudSelectContent>
    </HudSelect>
  )
}
