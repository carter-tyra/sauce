import * as React from "react"

import { HudCard, HudCardContent } from "@/registry/sauce/ui/hud-card"
import {
  HudCarousel,
  HudCarouselContent,
  HudCarouselItem,
  HudCarouselNext,
  HudCarouselPrevious,
} from "@/registry/sauce/ui/hud-carousel"

export default function CarouselOrientation() {
  return (
    <HudCarousel
      opts={{
        align: "start",
      }}
      orientation="vertical"
      className="w-full max-w-xs"
    >
      <HudCarouselContent className="-mt-1 h-[200px]">
        {Array.from({ length: 5 }).map((_, index) => (
          <HudCarouselItem key={index} className="pt-1 md:basis-1/2">
            <div className="p-1">
              <HudCard className="rounded-none border bg-transparent font-mono text-xs tracking-[-0.03em] shadow-sm">
                <HudCardContent className="flex items-center justify-center p-6">
                  <span className="text-foreground-secondary font-mono text-3xl font-semibold tracking-[-0.03em]">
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
