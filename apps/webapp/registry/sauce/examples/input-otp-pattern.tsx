"use client"

import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp"

import {
  HudInputOTP,
  HudInputOTPGroup,
  HudInputOTPSlot,
} from "@/registry/sauce/ui/hud-input-otp"

export default function InputOTPPattern() {
  return (
    <HudInputOTP maxLength={6} pattern={REGEXP_ONLY_DIGITS_AND_CHARS}>
      <HudInputOTPGroup>
        <HudInputOTPSlot index={0} />
        <HudInputOTPSlot index={1} />
        <HudInputOTPSlot index={2} />
        <HudInputOTPSlot index={3} />
        <HudInputOTPSlot index={4} />
        <HudInputOTPSlot index={5} />
      </HudInputOTPGroup>
    </HudInputOTP>
  )
}
