import { cn } from "@/registry/sauce/lib/utils"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCard,
  HudCardContent,
  HudCardDescription,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <HudCard className="border-border rounded-none border">
        <HudCardHeader>
          <HudCardTitle className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
            Login to your account
          </HudCardTitle>
          <HudCardDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            Enter your email below to login to your account
          </HudCardDescription>
        </HudCardHeader>
        <HudCardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <HudLabel
                  htmlFor="email"
                  className="text-primary/70 font-mono text-xs tracking-[-0.03em]"
                >
                  Email
                </HudLabel>
                <HudInput
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  className="text-foreground-secondary placeholder:text-foreground-secondary font-mono text-xs tracking-[-0.03em] placeholder:text-xs"
                />
              </div>
              <div className="grid gap-3">
                <div className="flex items-center">
                  <HudLabel
                    htmlFor="password"
                    className="text-primary/70 font-mono text-xs tracking-[-0.03em]"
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
                  className="text-foreground-secondary placeholder:text-foreground-secondary font-mono text-xs tracking-[-0.03em] placeholder:text-xs"
                />
              </div>
              <div className="flex flex-col gap-3">
                <HudButton
                  type="submit"
                  variant="secondary"
                  className="text-foreground-secondary hover:text-foreground-primary border-border w-full border font-mono text-xs tracking-[-0.03em]"
                >
                  Login
                </HudButton>
                <HudButton
                  variant="hologram"
                  className="text-foreground-secondary hover:text-foreground-primary border-border w-full border font-mono text-xs tracking-[-0.03em]"
                >
                  Login with Google
                </HudButton>
              </div>
            </div>
            <div className="text-foreground-secondary mt-4 text-center font-mono text-xs tracking-[-0.03em]">
              Don&apos;t have an account?{" "}
              <a
                href="#"
                className="!text-primary/70 font-mono text-xs tracking-[-0.03em] underline underline-offset-4"
              >
                Sign up
              </a>
            </div>
          </form>
        </HudCardContent>
      </HudCard>
    </div>
  )
}
