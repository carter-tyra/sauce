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

export default function SelectScrollable() {
  return (
    <HudSelect>
      <HudSelectTrigger className="w-[280px]">
        <HudSelectValue placeholder="HudSelect a timezone" />
      </HudSelectTrigger>
      <HudSelectContent>
        <SelectGroup>
          <SelectLabel>North America</SelectLabel>
          <HudSelectItem value="est">Eastern Standard Time (EST)</HudSelectItem>
          <HudSelectItem value="cst">Central Standard Time (CST)</HudSelectItem>
          <HudSelectItem value="mst">Mountain Standard Time (MST)</HudSelectItem>
          <HudSelectItem value="pst">Pacific Standard Time (PST)</HudSelectItem>
          <HudSelectItem value="akst">Alaska Standard Time (AKST)</HudSelectItem>
          <HudSelectItem value="hst">Hawaii Standard Time (HST)</HudSelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>Europe & Africa</SelectLabel>
          <HudSelectItem value="gmt">Greenwich Mean Time (GMT)</HudSelectItem>
          <HudSelectItem value="cet">Central European Time (CET)</HudSelectItem>
          <HudSelectItem value="eet">Eastern European Time (EET)</HudSelectItem>
          <HudSelectItem value="west">
            Western European Summer Time (WEST)
          </HudSelectItem>
          <HudSelectItem value="cat">Central Africa Time (CAT)</HudSelectItem>
          <HudSelectItem value="eat">East Africa Time (EAT)</HudSelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>Asia</SelectLabel>
          <HudSelectItem value="msk">Moscow Time (MSK)</HudSelectItem>
          <HudSelectItem value="ist">India Standard Time (IST)</HudSelectItem>
          <HudSelectItem value="cst_china">China Standard Time (CST)</HudSelectItem>
          <HudSelectItem value="jst">Japan Standard Time (JST)</HudSelectItem>
          <HudSelectItem value="kst">Korea Standard Time (KST)</HudSelectItem>
          <HudSelectItem value="ist_indonesia">
            Indonesia Central Standard Time (WITA)
          </HudSelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>Australia & Pacific</SelectLabel>
          <HudSelectItem value="awst">
            Australian Western Standard Time (AWST)
          </HudSelectItem>
          <HudSelectItem value="acst">
            Australian Central Standard Time (ACST)
          </HudSelectItem>
          <HudSelectItem value="aest">
            Australian Eastern Standard Time (AEST)
          </HudSelectItem>
          <HudSelectItem value="nzst">New Zealand Standard Time (NZST)</HudSelectItem>
          <HudSelectItem value="fjt">Fiji Time (FJT)</HudSelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>South America</SelectLabel>
          <HudSelectItem value="art">Argentina Time (ART)</HudSelectItem>
          <HudSelectItem value="bot">Bolivia Time (BOT)</HudSelectItem>
          <HudSelectItem value="brt">Brasilia Time (BRT)</HudSelectItem>
          <HudSelectItem value="clt">Chile Standard Time (CLT)</HudSelectItem>
        </SelectGroup>
      </HudSelectContent>
    </HudSelect>
  )
}
