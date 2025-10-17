import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCard,
  HudCardAction,
  HudCardContent,
  HudCardDescription,
  HudCardFooter,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"

export default function CardDemo() {
  return (
    <HudCard className="w-full max-w-sm">
      <HudCardHeader>
        <HudCardTitle>Login to your account</HudCardTitle>
        <HudCardDescription>
          Enter your email below to login to your account
        </HudCardDescription>
        <HudCardAction>
          <HudButton variant="link">Sign Up</HudButton>
        </HudCardAction>
      </HudCardHeader>
      <HudCardContent>
        <form>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <HudLabel htmlFor="email">Email</HudLabel>
              <HudInput
                id="email"
                type="email"
                placeholder="m@example.com"
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <HudLabel htmlFor="password">Password</HudLabel>
                <a
                  href="#"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  Forgot your password?
                </a>
              </div>
              <HudInput id="password" type="password" required />
            </div>
          </div>
        </form>
      </HudCardContent>
      <HudCardFooter className="flex-col gap-2">
        <HudButton type="submit" className="w-full">
          Login
        </HudButton>
        <HudButton variant="outline" className="w-full">
          Login with Google
        </HudButton>
      </HudCardFooter>
    </HudCard>
  )
}
