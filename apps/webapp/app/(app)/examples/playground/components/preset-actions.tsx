"use client"

import * as React from "react"
import { Dialog } from "@radix-ui/react-dialog"
import { MoreHorizontal } from "lucide-react"
import { toast } from "sonner"

import {
  HudAlertDialog,
  HudAlertDialogCancel,
  HudAlertDialogContent,
  HudAlertDialogDescription,
  HudAlertDialogFooter,
  HudAlertDialogHeader,
  HudAlertDialogTitle,
} from "@/registry/sauce/ui/hud-alert-dialog"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDialogClose,
  HudDialogContent,
  HudDialogDescription,
  HudDialogFooter,
  HudDialogHeader,
  HudDialogTitle,
} from "@/registry/sauce/ui/hud-dialog"
import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuSeparator,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"

export function PresetActions() {
  const [open, setIsOpen] = React.useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = React.useState(false)

  return (
    <>
      <HudDropdownMenu>
        <HudDropdownMenuTrigger asChild>
          <HudButton variant="secondary" size="icon">
            <span className="sr-only">Actions</span>
            <MoreHorizontal />
          </HudButton>
        </HudDropdownMenuTrigger>
        <HudDropdownMenuContent align="end">
          <HudDropdownMenuItem onSelect={() => setIsOpen(true)}>
            Content filter preferences
          </HudDropdownMenuItem>
          <HudDropdownMenuSeparator />
          <HudDropdownMenuItem
            onSelect={() => setShowDeleteDialog(true)}
            className="text-red-600"
          >
            Delete preset
          </HudDropdownMenuItem>
        </HudDropdownMenuContent>
      </HudDropdownMenu>
      <Dialog open={open} onOpenChange={setIsOpen}>
        <HudDialogContent>
          <HudDialogHeader>
            <HudDialogTitle>Content filter preferences</HudDialogTitle>
            <HudDialogDescription>
              The content filter flags text that may violate our content policy.
              It&apos;s powered by our moderation endpoint which is free to use
              to moderate your OpenAI API traffic. Learn more.
            </HudDialogDescription>
          </HudDialogHeader>
          <div className="py-6">
            <h4 className="text-muted-foreground text-sm">
              Playground Warnings
            </h4>
            <div className="flex items-start justify-between gap-4 pt-3">
              <HudSwitch name="show" id="show" defaultChecked={true} />
              <HudLabel className="grid gap-1 font-normal" htmlFor="show">
                <span className="font-semibold">
                  Show a warning when content is flagged
                </span>
                <span className="text-muted-foreground text-sm">
                  A warning will be shown when sexual, hateful, violent or
                  self-harm content is detected.
                </span>
              </HudLabel>
            </div>
          </div>
          <HudDialogFooter>
            <HudDialogClose asChild>
              <HudButton variant="secondary">Close</HudButton>
            </HudDialogClose>
          </HudDialogFooter>
        </HudDialogContent>
      </Dialog>
      <HudAlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <HudAlertDialogContent>
          <HudAlertDialogHeader>
            <HudAlertDialogTitle>Are you absolutely sure?</HudAlertDialogTitle>
            <HudAlertDialogDescription>
              This action cannot be undone. This preset will no longer be
              accessible by you or others you&apos;ve shared it with.
            </HudAlertDialogDescription>
          </HudAlertDialogHeader>
          <HudAlertDialogFooter>
            <HudAlertDialogCancel>Cancel</HudAlertDialogCancel>
            <HudButton
              variant="destructive"
              onClick={() => {
                setShowDeleteDialog(false)
                toast.success("This preset has been deleted.")
              }}
            >
              Delete
            </HudButton>
          </HudAlertDialogFooter>
        </HudAlertDialogContent>
      </HudAlertDialog>
    </>
  )
}
