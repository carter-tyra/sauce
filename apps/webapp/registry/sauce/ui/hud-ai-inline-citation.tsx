"use client";

import { HudBadge } from "@/registry/sauce/ui/hud-badge";
import {
  HudCarousel,
  type HudCarouselApi,
  HudCarouselContent,
  HudCarouselItem,
} from "@/registry/sauce/ui/hud-carousel";
import {
  HudHoverCard,
  HudHoverCardContent,
  HudHoverCardTrigger,
} from "@/registry/sauce/ui/hud-hover-card";
import { cn } from "@/lib/utils";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type HudInlineCitationProps = ComponentProps<"span">;

export const HudInlineCitation = ({
  className,
  ...props
}: HudInlineCitationProps) => (
  <span
    className={cn("group inline items-center gap-1", className)}
    {...props}
  />
);

export type HudInlineCitationTextProps = ComponentProps<"span">;

export const HudInlineCitationText = ({
  className,
  ...props
}: HudInlineCitationTextProps) => (
  <span
    className={cn("transition-colors group-hover:bg-accent", className)}
    {...props}
  />
);

export type HudInlineCitationCardProps = ComponentProps<typeof HudHoverCard>;

export const HudInlineCitationCard = (props: HudInlineCitationCardProps) => (
  <HudHoverCard closeDelay={0} openDelay={0} {...props} />
);

export type HudInlineCitationCardTriggerProps = ComponentProps<typeof HudBadge> & {
  sources: string[];
};

export const HudInlineCitationCardTrigger = ({
  sources,
  className,
  ...props
}: HudInlineCitationCardTriggerProps) => (
  <HudHoverCardTrigger asChild>
    <HudBadge
      className={cn("ml-1 rounded-full", className)}
      variant="secondary"
      {...props}
    >
      {sources.length ? (
        <>
          {new URL(sources[0]).hostname}{" "}
          {sources.length > 1 && `+${sources.length - 1}`}
        </>
      ) : (
        "unknown"
      )}
    </HudBadge>
  </HudHoverCardTrigger>
);

export type HudInlineCitationCardBodyProps = ComponentProps<"div">;

export const HudInlineCitationCardBody = ({
  className,
  ...props
}: HudInlineCitationCardBodyProps) => (
  <HudHoverCardContent className={cn("relative w-80 p-0", className)} {...props} />
);

const HudCarouselApiContext = createContext<HudCarouselApi | undefined>(undefined);

const useHudCarouselApi = () => {
  const context = useContext(HudCarouselApiContext);
  return context;
};

export type HudInlineCitationCarouselProps = ComponentProps<typeof HudCarousel>;

export const HudInlineCitationCarousel = ({
  className,
  children,
  ...props
}: HudInlineCitationCarouselProps) => {
  const [api, setApi] = useState<HudCarouselApi>();

  return (
    <HudCarouselApiContext.Provider value={api}>
      <HudCarousel className={cn("w-full", className)} setApi={setApi} {...props}>
        {children}
      </HudCarousel>
    </HudCarouselApiContext.Provider>
  );
};

export type HudInlineCitationCarouselContentProps = ComponentProps<"div">;

export const HudInlineCitationCarouselContent = (
  props: HudInlineCitationCarouselContentProps
) => <HudCarouselContent {...props} />;

export type HudInlineCitationCarouselItemProps = ComponentProps<"div">;

export const HudInlineCitationCarouselItem = ({
  className,
  ...props
}: HudInlineCitationCarouselItemProps) => (
  <HudCarouselItem
    className={cn("w-full space-y-2 p-4 pl-8", className)}
    {...props}
  />
);

export type HudInlineCitationCarouselHeaderProps = ComponentProps<"div">;

export const HudInlineCitationCarouselHeader = ({
  className,
  ...props
}: HudInlineCitationCarouselHeaderProps) => (
  <div
    className={cn(
      "flex items-center justify-between gap-2 rounded-t-md bg-secondary p-2",
      className
    )}
    {...props}
  />
);

export type HudInlineCitationCarouselIndexProps = ComponentProps<"div">;

export const HudInlineCitationCarouselIndex = ({
  children,
  className,
  ...props
}: HudInlineCitationCarouselIndexProps) => {
  const api = useHudCarouselApi();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <div
      className={cn(
        "flex flex-1 items-center justify-end px-3 py-1 text-muted-foreground text-xs",
        className
      )}
      {...props}
    >
      {children ?? `${current}/${count}`}
    </div>
  );
};

export type HudInlineCitationCarouselPrevProps = ComponentProps<"button">;

export const HudInlineCitationCarouselPrev = ({
  className,
  ...props
}: HudInlineCitationCarouselPrevProps) => {
  const api = useHudCarouselApi();

  const handleClick = useCallback(() => {
    if (api) {
      api.scrollPrev();
    }
  }, [api]);

  return (
    <button
      aria-label="Previous"
      className={cn("shrink-0", className)}
      onClick={handleClick}
      type="button"
      {...props}
    >
      <ArrowLeftIcon className="size-4 text-muted-foreground" />
    </button>
  );
};

export type HudInlineCitationCarouselNextProps = ComponentProps<"button">;

export const HudInlineCitationCarouselNext = ({
  className,
  ...props
}: HudInlineCitationCarouselNextProps) => {
  const api = useHudCarouselApi();

  const handleClick = useCallback(() => {
    if (api) {
      api.scrollNext();
    }
  }, [api]);

  return (
    <button
      aria-label="Next"
      className={cn("shrink-0", className)}
      onClick={handleClick}
      type="button"
      {...props}
    >
      <ArrowRightIcon className="size-4 text-muted-foreground" />
    </button>
  );
};

export type HudInlineCitationSourceProps = ComponentProps<"div"> & {
  title?: string;
  url?: string;
  description?: string;
};

export const HudInlineCitationSource = ({
  title,
  url,
  description,
  className,
  children,
  ...props
}: HudInlineCitationSourceProps) => (
  <div className={cn("space-y-1", className)} {...props}>
    {title && (
      <h4 className="truncate font-medium text-sm leading-tight">{title}</h4>
    )}
    {url && (
      <p className="truncate break-all text-muted-foreground text-xs">{url}</p>
    )}
    {description && (
      <p className="line-clamp-3 text-muted-foreground text-sm leading-relaxed">
        {description}
      </p>
    )}
    {children}
  </div>
);

export type HudInlineCitationQuoteProps = ComponentProps<"blockquote">;

export const HudInlineCitationQuote = ({
  children,
  className,
  ...props
}: HudInlineCitationQuoteProps) => (
  <blockquote
    className={cn(
      "border-muted border-l-2 pl-3 text-muted-foreground text-sm italic",
      className
    )}
    {...props}
  >
    {children}
  </blockquote>
);