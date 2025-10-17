import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDialog,
  HudDialogClose,
  HudDialogContent,
  HudDialogDescription,
  HudDialogFooter,
  HudDialogHeader,
  HudDialogTitle,
  HudDialogTrigger,
} from "@/registry/sauce/ui/hud-dialog"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"

export function DialogDemo() {
  return (
    <div className="flex flex-col items-start gap-4 md:flex-row">
      <DialogWithForm />
      <DialogScrollableContent />
      <DialogWithStickyFooter />
    </div>
  )
}

function DialogWithForm() {
  return (
    <HudDialog>
      <form>
        <HudDialogTrigger asChild>
          <HudButton variant="outline">Edit Profile</HudButton>
        </HudDialogTrigger>
        <HudDialogContent className="sm:max-w-[425px]">
          <HudDialogHeader>
            <HudDialogTitle>Edit profile</HudDialogTitle>
            <HudDialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </HudDialogDescription>
          </HudDialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <HudLabel htmlFor="name-1">Name</HudLabel>
              <HudInput id="name-1" name="name" defaultValue="Pedro Duarte" />
            </div>
            <div className="grid gap-3">
              <HudLabel htmlFor="username-1">Username</HudLabel>
              <HudInput id="username-1" name="username" defaultValue="@peduarte" />
            </div>
          </div>
          <HudDialogFooter>
            <HudDialogClose asChild>
              <HudButton variant="outline">Cancel</HudButton>
            </HudDialogClose>
            <HudButton type="submit">Save changes</HudButton>
          </HudDialogFooter>
        </HudDialogContent>
      </form>
    </HudDialog>
  )
}

function DialogScrollableContent() {
  return (
    <HudDialog>
      <HudDialogTrigger asChild>
        <HudButton variant="outline">Scrollable Content</HudButton>
      </HudDialogTrigger>
      <HudDialogContent className="sm:max-w-[425px]">
        <HudDialogHeader>
          <HudDialogTitle>Scrollable Content</HudDialogTitle>
          <HudDialogDescription>
            This is a dialog with scrollable content.
          </HudDialogDescription>
        </HudDialogHeader>
        <div className="-mx-6 max-h-[500px] overflow-y-auto px-6 text-sm">
          <h4 className="mb-4 text-lg leading-none font-medium">Lorem Ipsum</h4>
          {Array.from({ length: 10 }).map((_, index) => (
            <p key={index} className="mb-4 leading-normal">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          ))}
        </div>
      </HudDialogContent>
    </HudDialog>
  )
}

function DialogWithStickyFooter() {
  return (
    <HudDialog>
      <HudDialogTrigger asChild>
        <HudButton variant="outline">Sticky Footer</HudButton>
      </HudDialogTrigger>
      <HudDialogContent className="sm:max-w-lg">
        <HudDialogHeader>
          <HudDialogTitle>Scrollable Content</HudDialogTitle>
          <HudDialogDescription>
            This is a dialog with scrollable content.
          </HudDialogDescription>
        </HudDialogHeader>
        <div className="-mx-6 max-h-[500px] overflow-y-auto px-6 text-sm">
          <h4 className="mb-4 text-lg leading-none font-medium">Lorem Ipsum</h4>
          {Array.from({ length: 10 }).map((_, index) => (
            <p key={index} className="mb-4 leading-normal">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          ))}
        </div>
        <HudDialogFooter>
          <HudDialogClose asChild>
            <HudButton variant="outline">Close</HudButton>
          </HudDialogClose>
        </HudDialogFooter>
      </HudDialogContent>
    </HudDialog>
  )
}
