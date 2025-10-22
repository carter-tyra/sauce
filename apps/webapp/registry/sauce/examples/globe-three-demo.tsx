import { HudGlobeThree } from "@/registry/sauce/ui/hud-globe-three"

const markers = [
  {
    lat: 40.7128,
    lng: -74.006,
    label: "New York",
    color: "#ff0000",
    pulse: true,
  },
  { lat: 51.5074, lng: -0.1278, label: "London", color: "#00ff00" },
  {
    lat: 35.6762,
    lng: 139.6503,
    label: "Tokyo",
    color: "#0000ff",
    pulse: true,
  },
]

export default function GlobeThreeDemo() {
  return (
    <HudGlobeThree
      markers={markers}
      autoRotate
      rotationSpeed={0.001}
      className="h-[400px]"
    />
  )
}
