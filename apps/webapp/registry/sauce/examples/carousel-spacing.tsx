import * as React from "react"

import { HudCard, HudCardContent } from "@/registry/sauce/ui/hud-card"
import {
  HudCarousel,
  HudCarouselContent,
  HudCarouselItem,
  HudCarouselNext,
  HudCarouselPrevious,
} from "@/registry/sauce/ui/hud-carousel"

export default function CarouselSpacing() {
  return (
    <HudCarousel className="w-full max-w-sm">
      <HudCarouselContent className="-ml-1">
        {Array.from({ length: 5 }).map((_, index) => (
          <HudCarouselItem
            key={index}
            className="pl-1 md:basis-1/2 lg:basis-1/3"
          >
            <div className="p-1">
              <HudCard className="rounded-none border bg-transparent font-mono text-xs tracking-[-0.03em] shadow-sm">
                <HudCardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-foreground-secondary font-mono text-2xl font-semibold tracking-[-0.03em]">
                    {index + 1}
                  </span>
                </HudCardContent>
              </HudCard>
            </div>
          </HudCarouselItem>
        ))}
      </HudCarouselContent>
      <HudCarouselPrevious className="text-foreground-secondary rounded-none font-mono text-xs" />
      <HudCarouselNext className="text-foreground-secondary rounded-none font-mono text-xs" />
    </HudCarousel>
  )
}
