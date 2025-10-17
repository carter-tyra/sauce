import {
  AlertCircleIcon,
  BookmarkCheckIcon,
  CheckCircle2Icon,
  GiftIcon,
  PopcornIcon,
  ShieldAlertIcon,
} from "lucide-react"

import {
  HudAlert,
  HudAlertDescription,
  HudAlertTitle,
} from "@/registry/sauce/ui/hud-alert"
import { HudButton } from "@/registry/sauce/ui/hud-button"

export function AlertDemo() {
  return (
    <div className="grid max-w-xl items-start gap-4">
      <HudAlert>
        <CheckCircle2Icon />
        <HudAlertTitle>Success! Your changes have been saved</HudAlertTitle>
        <HudAlertDescription>
          This is an alert with icon, title and description.
        </HudAlertDescription>
      </HudAlert>
      <HudAlert>
        <BookmarkCheckIcon>Heads up!</BookmarkCheckIcon>
        <HudAlertDescription>
          This one has an icon and a description only. No title.
        </HudAlertDescription>
      </HudAlert>
      <HudAlert>
        <HudAlertDescription>
          This one has a description only. No title. No icon.
        </HudAlertDescription>
      </HudAlert>
      <HudAlert>
        <PopcornIcon />
        <HudAlertTitle>Let&apos;s try one with icon and title.</HudAlertTitle>
      </HudAlert>
      <HudAlert>
        <ShieldAlertIcon />
        <HudAlertTitle>
          This is a very long alert title that demonstrates how the component
          handles extended text content and potentially wraps across multiple
          lines
        </HudAlertTitle>
      </HudAlert>
      <HudAlert>
        <GiftIcon />
        <HudAlertDescription>
          This is a very long alert description that demonstrates how the
          component handles extended text content and potentially wraps across
          multiple lines
        </HudAlertDescription>
      </HudAlert>
      <HudAlert>
        <AlertCircleIcon />
        <HudAlertTitle>
          This is an extremely long alert title that spans multiple lines to
          demonstrate how the component handles very lengthy headings while
          maintaining readability and proper text wrapping behavior
        </HudAlertTitle>
        <HudAlertDescription>
          This is an equally long description that contains detailed information
          about the alert. It shows how the component can accommodate extensive
          content while preserving proper spacing, alignment, and readability
          across different screen sizes and viewport widths. This helps ensure
          the user experience remains consistent regardless of the content
          length.
        </HudAlertDescription>
      </HudAlert>
      <HudAlert variant="destructive">
        <AlertCircleIcon />
        <HudAlertTitle>Something went wrong!</HudAlertTitle>
        <HudAlertDescription>
          Your session has expired. Please log in again.
        </HudAlertDescription>
      </HudAlert>
      <HudAlert variant="destructive">
        <AlertCircleIcon />
        <HudAlertTitle>Unable to process your payment.</HudAlertTitle>
        <HudAlertDescription>
          <p>Please verify your billing information and try again.</p>
          <ul className="list-inside list-disc text-sm">
            <li>Check your card details</li>
            <li>Ensure sufficient funds</li>
            <li>Verify billing address</li>
          </ul>
        </HudAlertDescription>
      </HudAlert>
      <HudAlert>
        <CheckCircle2Icon />
        <HudAlertTitle className="max-w-[calc(100%-4rem)] overflow-ellipsis">
          The selected emails have been marked as spam.
        </HudAlertTitle>
        <HudButton
          size="sm"
          variant="outline"
          className="absolute top-2.5 right-3 h-6 shadow-none"
        >
          Undo
        </HudButton>
      </HudAlert>
      <HudAlert className="border-amber-50 bg-amber-50 text-amber-900 dark:border-amber-950 dark:bg-amber-950 dark:text-amber-100">
        <CheckCircle2Icon />
        <HudAlertTitle>Plot Twist: This Alert is Actually Amber!</HudAlertTitle>
        <HudAlertDescription>
          This one has custom colors for light and dark mode.
        </HudAlertDescription>
      </HudAlert>
    </div>
  )
}
