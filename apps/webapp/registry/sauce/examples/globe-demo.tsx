import { HudGlobe } from "@/registry/sauce/ui/hud-globe"

const markers = [
  { lat: 40.7128, lng: -74.006, label: "New York" },
  { lat: 51.5074, lng: -0.1278, label: "London" },
  { lat: 35.6762, lng: 139.6503, label: "Tokyo" },
]

export default function GlobeDemo() {
  return <HudGlobe size={300} animated markers={markers} />
}
