import {
  HudInputOTP,
  HudInputOTPGroup,
  HudInputOTPSeparator,
  HudInputOTPSlot,
} from "@/registry/sauce/ui/hud-input-otp"

export default function InputOTPDemo() {
  return (
    <HudInputOTP maxLength={6}>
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
  )
}
