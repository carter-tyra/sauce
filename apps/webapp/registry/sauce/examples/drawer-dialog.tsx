"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { useMediaQuery } from "@/hooks/use-media-query"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDialog,
  HudDialogContent,
  HudDialogDescription,
  HudDialogHeader,
  HudDialogTitle,
  HudDialogTrigger,
} from "@/registry/sauce/ui/hud-dialog"
import {
  HudDrawer,
  HudDrawerClose,
  HudDrawerContent,
  HudDrawerDescription,
  HudDrawerFooter,
  HudDrawerHeader,
  HudDrawerTitle,
  HudDrawerTrigger,
} from "@/registry/sauce/ui/hud-drawer"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"

export default function DrawerDialogDemo() {
  const [open, setOpen] = React.useState(false)
  const isDesktop = useMediaQuery("(min-width: 768px)")

  if (isDesktop) {
    return (
      <HudDialog open={open} onOpenChange={setOpen}>
        <HudDialogTrigger asChild>
          <HudButton
            variant="outline"
            className="text-foreground-secondary border-border bg-accent border font-mono text-xs uppercase"
          >
            Edit Profile
          </HudButton>
        </HudDialogTrigger>
        <HudDialogContent className="sm:max-w-[425px]">
          <HudDialogHeader>
            <HudDialogTitle className="text-primary/90 font-mono text-sm">
              Edit profile
            </HudDialogTitle>
            <HudDialogDescription className="text-foreground-secondary font-mono text-xs">
              Make changes to your profile here. Click save when you&apos;re
              done.
            </HudDialogDescription>
          </HudDialogHeader>
          <ProfileForm />
        </HudDialogContent>
      </HudDialog>
    )
  }

  return (
    <HudDrawer open={open} onOpenChange={setOpen}>
      <HudDrawerTrigger asChild>
        <HudButton
          variant="outline"
          className="text-foreground-secondary border-border bg-accent border font-mono text-xs uppercase"
        >
          Edit Profile
        </HudButton>
      </HudDrawerTrigger>
      <HudDrawerContent>
        <HudDrawerHeader className="text-left">
          <HudDrawerTitle className="text-primary/90 font-mono text-sm">
            Edit profile
          </HudDrawerTitle>
          <HudDrawerDescription className="text-foreground-secondary font-mono text-xs">
            Make changes to your profile here. Click save when you&apos;re done.
          </HudDrawerDescription>
        </HudDrawerHeader>
        <ProfileForm className="px-4" />
        <HudDrawerFooter className="pt-2">
          <HudDrawerClose asChild>
            <HudButton
              variant="outline"
              className="text-foreground-secondary border-border bg-accent border font-mono text-xs uppercase"
            >
              Cancel
            </HudButton>
          </HudDrawerClose>
        </HudDrawerFooter>
      </HudDrawerContent>
    </HudDrawer>
  )
}

function ProfileForm({ className }: React.ComponentProps<"form">) {
  return (
    <form className={cn("grid items-start gap-6", className)}>
      <div className="grid gap-3">
        <HudLabel
          htmlFor="email"
          className="text-primary/70 font-mono text-xs tracking-[-0.03em] uppercase"
        >
          Email
        </HudLabel>
        <HudInput
          type="email"
          id="email"
          defaultValue="sauceui@example.com"
          className="text-foreground-secondary border-border bg-accent border font-mono text-xs"
        />
      </div>
      <div className="grid gap-3">
        <HudLabel
          htmlFor="username"
          className="text-primary/70 font-mono text-xs tracking-[-0.03em] uppercase"
        >
          Username
        </HudLabel>
        <HudInput
          id="username"
          defaultValue="@sauceui"
          className="text-foreground-secondary border-border bg-accent border font-mono text-xs"
        />
      </div>
      <HudButton
        type="submit"
        variant="secondary"
        className="text-foreground-secondary border-border bg-accent border font-mono text-xs uppercase"
      >
        Save changes
      </HudButton>
    </form>
  )
}
