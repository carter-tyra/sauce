"use client"

import { HudJoystick } from "@/registry/sauce/ui/hud-joystick"

export default function JoystickDemo() {
  return (
    <div className="flex gap-8">
      <HudJoystick
        size={180}
        label="Left Stick"
        onDirectionChange={(x, y) => console.log("Left:", x, y)}
      />
      <HudJoystick
        size={180}
        label="Right Stick"
        onDirectionChange={(x, y) => console.log("Right:", x, y)}
      />
    </div>
  )
}
