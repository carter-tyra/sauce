import * as React from "react"

import { HudCard, HudCardContent } from "@/registry/sauce/ui/hud-card"
import {
  HudCarousel,
  HudCarouselContent,
  HudCarouselItem,
  HudCarouselNext,
  HudCarouselPrevious,
} from "@/registry/sauce/ui/hud-carousel"

export default function CarouselSize() {
  return (
    <HudCarousel
      opts={{
        align: "start",
      }}
      className="w-full max-w-sm"
    >
      <HudCarouselContent>
        {Array.from({ length: 5 }).map((_, index) => (
          <HudCarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
            <div className="p-1">
              <HudCard>
                <HudCardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-3xl font-semibold">{index + 1}</span>
                </HudCardContent>
              </HudCard>
            </div>
          </HudCarouselItem>
        ))}
      </HudCarouselContent>
      <HudCarouselPrevious />
      <HudCarouselNext />
    </HudCarousel>
  )
}
