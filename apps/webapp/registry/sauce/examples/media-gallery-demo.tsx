import { HudMediaGallery } from "@/registry/sauce/ui/hud-media-gallery"

const images = [
  { src: "/placeholder.svg", alt: "Image 1", caption: "First image" },
  { src: "/placeholder.svg", alt: "Image 2", caption: "Second image" },
  { src: "/placeholder.svg", alt: "Image 3", caption: "Third image" },
  { src: "/placeholder.svg", alt: "Image 4", caption: "Fourth image" },
  { src: "/placeholder.svg", alt: "Image 5", caption: "Fifth image" },
  { src: "/placeholder.svg", alt: "Image 6", caption: "Sixth image" },
]

export default function MediaGalleryDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudMediaGallery images={images} layout="grid" columns={3} lightbox />
      <HudMediaGallery
        images={images.slice(0, 4)}
        layout="masonry"
        columns={2}
      />
    </div>
  )
}
