import {
  HudAvatar,
  HudAvatarFallback,
  HudAvatarImage,
} from "@/registry/sauce/ui/hud-avatar"

export default function AvatarDemo() {
  return (
    <div className="flex flex-row flex-wrap items-center gap-12">
      <HudAvatar>
        <HudAvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <HudAvatarFallback>CN</HudAvatarFallback>
      </HudAvatar>
      <HudAvatar className="rounded-lg">
        <HudAvatarImage
          src="https://github.com/evilrabbit.png"
          alt="@evilrabbit"
        />
        <HudAvatarFallback>ER</HudAvatarFallback>
      </HudAvatar>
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
    </div>
  )
}
