import Image from "next/image"
import { BathIcon, BedIcon, LandPlotIcon } from "lucide-react"

import {
  HudAvatar,
  HudAvatarFallback,
  HudAvatarImage,
} from "@/registry/sauce/ui/hud-avatar"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCard,
  HudCardContent,
  HudCardDescription,
  HudCardFooter,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"

export function CardDemo() {
  return (
    <div className="flex flex-col items-start gap-4">
      <HudCard className="w-full max-w-sm">
        <HudCardHeader>
          <HudCardTitle>Login to your account</HudCardTitle>
          <HudCardDescription>
            Enter your email below to login to your account
          </HudCardDescription>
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
          <div className="mt-4 text-center text-sm">
            Don&apos;t have an account?{" "}
            <a href="#" className="underline underline-offset-4">
              Sign up
            </a>
          </div>
        </HudCardFooter>
      </HudCard>
      <HudCard>
        <HudCardHeader>
          <HudCardTitle>Meeting Notes</HudCardTitle>
          <HudCardDescription>
            Transcript from the meeting with the client.
          </HudCardDescription>
        </HudCardHeader>
        <HudCardContent className="text-sm">
          <p>
            Client requested dashboard redesign with focus on mobile
            responsiveness.
          </p>
          <ol className="mt-4 flex list-decimal flex-col gap-2 pl-6">
            <li>New analytics widgets for daily/weekly metrics</li>
            <li>Simplified navigation menu</li>
            <li>Dark mode support</li>
            <li>Timeline: 6 weeks</li>
            <li>Follow-up meeting scheduled for next Tuesday</li>
          </ol>
        </HudCardContent>
        <HudCardFooter>
          <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
            <HudAvatar>
              <HudAvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <HudAvatarFallback>CN</HudAvatarFallback>
            </HudAvatar>
            <HudAvatar>
              <HudAvatarImage src="https://github.com/leerob.png" alt="@leerob" />
              <HudAvatarFallback>LR</HudAvatarFallback>
            </HudAvatar>
            <HudAvatar>
              <HudAvatarImage
                src="https://github.com/evilrabbit.png"
                alt="@evilrabbit"
              />
              <HudAvatarFallback>ER</HudAvatarFallback>
            </HudAvatar>
          </div>
        </HudCardFooter>
      </HudCard>
      <HudCard>
        <HudCardHeader>
          <HudCardTitle>Is this an image?</HudCardTitle>
          <HudCardDescription>This is a card with an image.</HudCardDescription>
        </HudCardHeader>
        <HudCardContent className="px-0">
          <Image
            src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
            alt="Photo by Drew Beamer"
            className="aspect-video object-cover"
            width={500}
            height={500}
          />
        </HudCardContent>
        <HudCardFooter className="flex items-center gap-2">
          <HudBadge variant="outline">
            <BedIcon /> 4
          </HudBadge>
          <HudBadge variant="outline">
            <BathIcon /> 2
          </HudBadge>
          <HudBadge variant="outline">
            <LandPlotIcon /> 350m²
          </HudBadge>
          <div className="ml-auto font-medium tabular-nums">$135,000</div>
        </HudCardFooter>
      </HudCard>
      <div className="flex w-full flex-wrap items-start gap-8 md:*:data-[slot=card]:basis-1/4">
        <HudCard>
          <HudCardContent className="text-sm">Content Only</HudCardContent>
        </HudCard>
        <HudCard>
          <HudCardHeader>
            <HudCardTitle>Header Only</HudCardTitle>
            <HudCardDescription>
              This is a card with a header and a description.
            </HudCardDescription>
          </HudCardHeader>
        </HudCard>
        <HudCard>
          <HudCardHeader>
            <HudCardTitle>Header and Content</HudCardTitle>
            <HudCardDescription>
              This is a card with a header and a content.
            </HudCardDescription>
          </HudCardHeader>
          <HudCardContent className="text-sm">Content</HudCardContent>
        </HudCard>
        <HudCard>
          <HudCardFooter className="text-sm">Footer Only</HudCardFooter>
        </HudCard>
        <HudCard>
          <HudCardHeader>
            <HudCardTitle>Header + Footer</HudCardTitle>
            <HudCardDescription>
              This is a card with a header and a footer.
            </HudCardDescription>
          </HudCardHeader>
          <HudCardFooter className="text-sm">Footer</HudCardFooter>
        </HudCard>
        <HudCard>
          <HudCardContent className="text-sm">Content</HudCardContent>
          <HudCardFooter className="text-sm">Footer</HudCardFooter>
        </HudCard>
        <HudCard>
          <HudCardHeader>
            <HudCardTitle>Header + Footer</HudCardTitle>
            <HudCardDescription>
              This is a card with a header and a footer.
            </HudCardDescription>
          </HudCardHeader>
          <HudCardContent className="text-sm">Content</HudCardContent>
          <HudCardFooter className="text-sm">Footer</HudCardFooter>
        </HudCard>
      </div>
    </div>
  )
}
