import * as React from "react"

import { HudCard, HudCardContent } from "@/registry/sauce/ui/hud-card"
import {
  HudCarousel,
  HudCarouselContent,
  HudCarouselItem,
  HudCarouselNext,
  HudCarouselPrevious,
} from "@/registry/sauce/ui/hud-carousel"

export function CarouselDemo() {
  return (
    <div className="hidden w-full flex-col items-center gap-4 @4xl:flex">
      <HudCarousel className="max-w-sm *:data-[slot=carousel-next]:hidden *:data-[slot=carousel-previous]:hidden *:data-[slot=carousel-next]:md:inline-flex *:data-[slot=carousel-previous]:md:inline-flex">
        <HudCarouselContent>
          {Array.from({ length: 5 }).map((_, index) => (
            <HudCarouselItem key={index}>
              <div className="p-1">
                <HudCard>
                  <HudCardContent className="flex aspect-square items-center justify-center p-6">
                    <span className="text-4xl font-semibold">{index + 1}</span>
                  </HudCardContent>
                </HudCard>
              </div>
            </HudCarouselItem>
          ))}
        </HudCarouselContent>
        <HudCarouselPrevious />
        <HudCarouselNext />
      </HudCarousel>
      <HudCarousel
        className="max-w-sm *:data-[slot=carousel-next]:hidden *:data-[slot=carousel-previous]:hidden *:data-[slot=carousel-next]:md:inline-flex *:data-[slot=carousel-previous]:md:inline-flex"
        opts={{
          align: "start",
        }}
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
      <HudCarousel className="max-w-sm *:data-[slot=carousel-next]:hidden *:data-[slot=carousel-previous]:hidden *:data-[slot=carousel-next]:md:inline-flex *:data-[slot=carousel-previous]:md:inline-flex">
        <HudCarouselContent className="-ml-1">
          {Array.from({ length: 5 }).map((_, index) => (
            <HudCarouselItem key={index} className="pl-1 md:basis-1/2">
              <div className="p-1">
                <HudCard>
                  <HudCardContent className="flex aspect-square items-center justify-center p-6">
                    <span className="text-2xl font-semibold">{index + 1}</span>
                  </HudCardContent>
                </HudCard>
              </div>
            </HudCarouselItem>
          ))}
        </HudCarouselContent>
        <HudCarouselPrevious />
        <HudCarouselNext />
      </HudCarousel>
    </div>
  )
}
