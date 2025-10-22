import { HudRating } from "@/registry/sauce/ui/hud-rating"

export default function RatingDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudRating value={3} max={5} readOnly showValue size="sm" />
      <HudRating value={4.5} max={5} precision={0.5} showValue size="md" />
      <HudRating value={0} max={5} showValue size="lg" />
    </div>
  )
}
