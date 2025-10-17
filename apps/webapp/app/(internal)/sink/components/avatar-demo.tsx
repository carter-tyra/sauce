import {
  HudAvatar,
  HudAvatarFallback,
  HudAvatarImage,
} from "@/registry/sauce/ui/hud-avatar"

export function AvatarDemo() {
  return (
    <div className="flex flex-row flex-wrap items-center gap-4">
      <HudAvatar>
        <HudAvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <HudAvatarFallback>CN</HudAvatarFallback>
      </HudAvatar>
      <HudAvatar>
        <HudAvatarFallback>CN</HudAvatarFallback>
      </HudAvatar>
      <HudAvatar className="size-12">
        <HudAvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <HudAvatarFallback>CN</HudAvatarFallback>
      </HudAvatar>
      <HudAvatar className="">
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
            alt="@carter_sauce"
          />
          <HudAvatarFallback>CT</HudAvatarFallback>
        </HudAvatar>
      </div>
      <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:size-12 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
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
            alt="@carter_sauce"
          />
          <HudAvatarFallback>CT</HudAvatarFallback>
        </HudAvatar>
      </div>
      <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 hover:space-x-1 *:data-[slot=avatar]:size-12 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale *:data-[slot=avatar]:transition-all *:data-[slot=avatar]:duration-300 *:data-[slot=avatar]:ease-in-out">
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
          <HudAvatarFallback>CT</HudAvatarFallback>
        </HudAvatar>
      </div>
    </div>
  )
}
