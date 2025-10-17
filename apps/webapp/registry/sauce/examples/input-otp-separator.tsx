import React from "react"

import {
  HudInputOTP,
  HudInputOTPGroup,
  HudInputOTPSeparator,
  HudInputOTPSlot,
} from "@/registry/sauce/ui/hud-input-otp"

export default function InputOTPWithSeparator() {
  return (
    <HudInputOTP maxLength={6}>
      <HudInputOTPGroup>
        <HudInputOTPSlot index={0} />
        <HudInputOTPSlot index={1} />
      </HudInputOTPGroup>
      <HudInputOTPSeparator />
      <HudInputOTPGroup>
        <HudInputOTPSlot index={2} />
        <HudInputOTPSlot index={3} />
      </HudInputOTPGroup>
      <HudInputOTPSeparator />
      <HudInputOTPGroup>
        <HudInputOTPSlot index={4} />
        <HudInputOTPSlot index={5} />
      </HudInputOTPGroup>
    </HudInputOTP>
  )
}
