"use client"

import * as React from "react"

import {
  HudInputOTP,
  HudInputOTPGroup,
  HudInputOTPSlot,
} from "@/registry/sauce/ui/hud-input-otp"

export default function InputOTPControlled() {
  const [value, setValue] = React.useState("")

  return (
    <div className="space-y-2">
      <HudInputOTP
        maxLength={6}
        value={value}
        onChange={(value) => setValue(value)}
      >
        <HudInputOTPGroup>
          <HudInputOTPSlot index={0} />
          <HudInputOTPSlot index={1} />
          <HudInputOTPSlot index={2} />
          <HudInputOTPSlot index={3} />
          <HudInputOTPSlot index={4} />
          <HudInputOTPSlot index={5} />
        </HudInputOTPGroup>
      </HudInputOTP>
      <div className="text-foreground-secondary text-center font-mono text-xs tracking-[-0.03em]">
        {value === "" ? (
          <>Enter your one-time password.</>
        ) : (
          <>You entered: {value}</>
        )}
      </div>
    </div>
  )
}
