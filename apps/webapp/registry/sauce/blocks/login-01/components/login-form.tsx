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
      <HudCard>
        <HudCardHeader>
          <HudCardTitle>Login to your account</HudCardTitle>
          <HudCardDescription>
            Enter your email below to login to your account
          </HudCardDescription>
        </HudCardHeader>
        <HudCardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <HudLabel htmlFor="email">Email</HudLabel>
                <HudInput
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="grid gap-3">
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
              <div className="flex flex-col gap-3">
                <HudButton type="submit" className="w-full">
                  Login
                </HudButton>
                <HudButton variant="outline" className="w-full">
                  Login with Google
                </HudButton>
              </div>
            </div>
            <div className="mt-4 text-center text-sm">
              Don&apos;t have an account?{" "}
              <a href="#" className="underline underline-offset-4">
                Sign up
              </a>
            </div>
          </form>
        </HudCardContent>
      </HudCard>
    </div>
  )
}
