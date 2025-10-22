import { HudAnnouncementBanner } from "@/registry/sauce/ui/hud-announcement-banner"
import { HudButton } from "@/registry/sauce/ui/hud-button"

export default function AnnouncementBannerDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudAnnouncementBanner
        message="New features available! Check out our latest updates."
        variant="default"
      />
      <HudAnnouncementBanner
        message="System maintenance scheduled for tonight at 10 PM."
        variant="info"
        dismissible={false}
      />
      <HudAnnouncementBanner
        message="Your profile has been successfully updated."
        variant="success"
        action={
          <HudButton variant="ghost" size="icon" className="font-mono text-xs">
            View
          </HudButton>
        }
      />
      <HudAnnouncementBanner
        message="Warning: Low disk space detected."
        variant="warning"
      />
      <HudAnnouncementBanner
        message="Error: Failed to connect to server."
        variant="error"
      />
    </div>
  )
}
