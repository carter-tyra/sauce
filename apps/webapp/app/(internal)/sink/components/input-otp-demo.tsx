"use client"

import * as React from "react"
import { REGEXP_ONLY_DIGITS } from "input-otp"

import {
  HudInputOTP,
  HudInputOTPGroup,
  HudInputOTPSeparator,
  HudInputOTPSlot,
} from "@/registry/sauce/ui/hud-input-otp"

import { HudLabel } from "@/registry/sauce/ui/hud-label"

export function InputOTPDemo() {
  return (
    <div className="flex flex-col flex-wrap gap-6 md:flex-row">
      <InputOTPSimple />
      <InputOTPPattern />
      <InputOTPWithSeparator />
      <InputOTPWithSpacing />
    </div>
  )
}

function InputOTPSimple() {
  return (
    <div className="grid gap-2">
      <HudLabel htmlFor="simple">Simple</HudLabel>
      <HudInputOTP id="simple" maxLength={6}>
        <HudInputOTPGroup>
          <HudInputOTPSlot index={0} />
          <HudInputOTPSlot index={1} />
          <HudInputOTPSlot index={2} />
        </HudInputOTPGroup>
        <HudInputOTPSeparator />
        <HudInputOTPGroup>
          <HudInputOTPSlot index={3} />
          <HudInputOTPSlot index={4} />
          <HudInputOTPSlot index={5} />
        </HudInputOTPGroup>
      </HudInputOTP>
    </div>
  )
}

function InputOTPPattern() {
  return (
    <div className="grid gap-2">
      <HudLabel htmlFor="digits-only">Digits Only</HudLabel>
      <HudInputOTP id="digits-only" maxLength={6} pattern={REGEXP_ONLY_DIGITS}>
        <HudInputOTPGroup>
          <HudInputOTPSlot index={0} />
          <HudInputOTPSlot index={1} />
          <HudInputOTPSlot index={2} />
          <HudInputOTPSlot index={3} />
          <HudInputOTPSlot index={4} />
          <HudInputOTPSlot index={5} />
        </HudInputOTPGroup>
      </HudInputOTP>
    </div>
  )
}

function InputOTPWithSeparator() {
  const [value, setValue] = React.useState("123456")

  return (
    <div className="grid gap-2">
      <HudLabel htmlFor="with-separator">With Separator</HudLabel>
      <HudInputOTP
        id="with-separator"
        maxLength={6}
        value={value}
        onChange={setValue}
      >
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
    </div>
  )
}

function InputOTPWithSpacing() {
  return (
    <div className="grid gap-2">
      <HudLabel htmlFor="with-spacing">With Spacing</HudLabel>
      <HudInputOTP id="with-spacing" maxLength={6}>
        <HudInputOTPGroup className="gap-2 *:data-[slot=input-otp-slot]: *:data-[slot=input-otp-slot]:border">
          <HudInputOTPSlot index={0} aria-invalid="true" />
          <HudInputOTPSlot index={1} aria-invalid="true" />
          <HudInputOTPSlot index={2} aria-invalid="true" />
          <HudInputOTPSlot index={3} aria-invalid="true" />
        </HudInputOTPGroup>
      </HudInputOTP>
    </div>
  )
}
