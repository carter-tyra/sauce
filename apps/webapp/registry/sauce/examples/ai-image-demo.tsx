import { HudImage } from "@/registry/sauce/ui/hud-ai-image"

export default function AiImageDemo() {
  // Example base64 image data
  const base64 =
    "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzMzMyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE4IiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+QUkgSW1hZ2U8L3RleHQ+PC9zdmc+"

  return (
    <HudImage base64={base64} mediaType="image/svg+xml" alt="AI Generated" />
  )
}
