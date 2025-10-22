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
        <HudCardTitle className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
          Login to your account
        </HudCardTitle>
        <HudCardDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          Enter your email below to login to your account
        </HudCardDescription>
        <HudCardAction>
          <HudButton
            variant="link"
            className="font-mono text-xs tracking-[-0.03em] uppercase"
          >
            Sign Up
          </HudButton>
        </HudCardAction>
      </HudCardHeader>
      <HudCardContent>
        <form>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <HudLabel
                htmlFor="email"
                className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]"
              >
                Email
              </HudLabel>
              <HudInput
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                className="font-mono text-xs tracking-[-0.03em]"
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <HudLabel
                  htmlFor="password"
                  className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]"
                >
                  Password
                </HudLabel>
                <a
                  href="#"
                  className="text-foreground-secondary ml-auto inline-block font-mono text-[10px] tracking-[-0.03em] underline-offset-4 hover:underline"
                >
                  Forgot your password?
                </a>
              </div>
              <HudInput
                id="password"
                type="password"
                required
                className="font-mono text-xs tracking-[-0.03em]"
              />
            </div>
          </div>
        </form>
      </HudCardContent>
      <HudCardFooter className="flex-col gap-2">
        <HudButton
          type="submit"
          variant="outline"
          className="border-border text-primary/90 w-full border bg-black/95 font-mono text-xs tracking-[-0.03em] uppercase"
        >
          Login
        </HudButton>
        <HudButton
          variant="outline"
          className="border-border text-primary/90 w-full border font-mono text-xs tracking-[-0.03em] uppercase"
        >
          Login with Google
        </HudButton>
      </HudCardFooter>
    </HudCard>
  )
}
