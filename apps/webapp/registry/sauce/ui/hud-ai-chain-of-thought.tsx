"use client";

import { useControllableState } from "@radix-ui/react-use-controllable-state";
import { HudBadge } from "@/registry/sauce/ui/hud-badge";
import {
  HudCollapsible,
  HudCollapsibleContent,
  HudCollapsibleTrigger,
} from "@/registry/sauce/ui/hud-collapsible";
import { cn } from "@/lib/utils";
import {
  BrainIcon,
  ChevronDownIcon,
  DotIcon,
  type LucideIcon,
} from "lucide-react";
import type { ComponentProps } from "react";
import { createContext, memo, useContext, useMemo } from "react";

type HudChainOfThoughtContextValue = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
};

const HudChainOfThoughtContext = createContext<HudChainOfThoughtContextValue | null>(
  null
);

const useHudChainOfThought = () => {
  const context = useContext(HudChainOfThoughtContext);
  if (!context) {
    throw new Error(
      "HudChainOfThought components must be used within HudChainOfThought"
    );
  }
  return context;
};

export type HudChainOfThoughtProps = ComponentProps<"div"> & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export const HudChainOfThought = memo(
  ({
    className,
    open,
    defaultOpen = false,
    onOpenChange,
    children,
    ...props
  }: HudChainOfThoughtProps) => {
    const [isOpen, setIsOpen] = useControllableState({
      prop: open,
      defaultProp: defaultOpen,
      onChange: onOpenChange,
    });

    const hudChainOfThoughtContext = useMemo(
      () => ({ isOpen: isOpen || false, setIsOpen }),
      [isOpen, setIsOpen]
    );

    return (
      <HudChainOfThoughtContext.Provider value={hudChainOfThoughtContext}>
        <div
          className={cn("not-prose max-w-prose space-y-4", className)}
          {...props}
        >
          {children}
        </div>
      </HudChainOfThoughtContext.Provider>
    );
  }
);

export type HudChainOfThoughtHeaderProps = ComponentProps<
  typeof HudCollapsibleTrigger
>;

export const HudChainOfThoughtHeader = memo(
  ({ className, children, ...props }: HudChainOfThoughtHeaderProps) => {
    const { isOpen, setIsOpen } = useHudChainOfThought();

    return (
      <HudCollapsible onOpenChange={setIsOpen} open={isOpen}>
        <HudCollapsibleTrigger
          className={cn(
            "flex w-full items-center gap-2 text-muted-foreground text-sm transition-colors hover:text-foreground",
            className
          )}
          {...props}
        >
          <BrainIcon className="size-4" />
          <span className="flex-1 text-left">
            {children ?? "Chain of Thought"}
          </span>
          <ChevronDownIcon
            className={cn(
              "size-4 transition-transform",
              isOpen ? "rotate-180" : "rotate-0"
            )}
          />
        </HudCollapsibleTrigger>
      </HudCollapsible>
    );
  }
);

export type HudChainOfThoughtStepProps = ComponentProps<"div"> & {
  icon?: LucideIcon;
  label: string;
  description?: string;
  status?: "complete" | "active" | "pending";
};

export const HudChainOfThoughtStep = memo(
  ({
    className,
    icon: Icon = DotIcon,
    label,
    description,
    status = "complete",
    children,
    ...props
  }: HudChainOfThoughtStepProps) => {
    const statusStyles = {
      complete: "text-muted-foreground",
      active: "text-foreground",
      pending: "text-muted-foreground/50",
    };

    return (
      <div
        className={cn(
          "flex gap-2 text-sm",
          statusStyles[status],
          "fade-in-0 slide-in-from-top-2 animate-in",
          className
        )}
        {...props}
      >
        <div className="relative mt-0.5">
          <Icon className="size-4" />
          <div className="-mx-px absolute top-7 bottom-0 left-1/2 w-px bg-border" />
        </div>
        <div className="flex-1 space-y-2">
          <div>{label}</div>
          {description && (
            <div className="text-muted-foreground text-xs">{description}</div>
          )}
          {children}
        </div>
      </div>
    );
  }
);

export type HudChainOfThoughtSearchResultsProps = ComponentProps<"div">;

export const HudChainOfThoughtSearchResults = memo(
  ({ className, ...props }: HudChainOfThoughtSearchResultsProps) => (
    <div className={cn("flex items-center gap-2", className)} {...props} />
  )
);

export type HudChainOfThoughtSearchResultProps = ComponentProps<typeof HudBadge>;

export const HudChainOfThoughtSearchResult = memo(
  ({ className, children, ...props }: HudChainOfThoughtSearchResultProps) => (
    <HudBadge
      className={cn("gap-1 px-2 py-0.5 font-normal text-xs", className)}
      variant="secondary"
      {...props}
    >
      {children}
    </HudBadge>
  )
);

export type HudChainOfThoughtContentProps = ComponentProps<
  typeof HudCollapsibleContent
>;

export const HudChainOfThoughtContent = memo(
  ({ className, children, ...props }: HudChainOfThoughtContentProps) => {
    const { isOpen } = useHudChainOfThought();

    return (
      <HudCollapsible open={isOpen}>
        <HudCollapsibleContent
          className={cn(
            "mt-2 space-y-3",
            "data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-top-2 data-[state=open]:slide-in-from-top-2 text-popover-foreground outline-none data-[state=closed]:animate-out data-[state=open]:animate-in",
            className
          )}
          {...props}
        >
          {children}
        </HudCollapsibleContent>
      </HudCollapsible>
    );
  }
);

export type HudChainOfThoughtImageProps = ComponentProps<"div"> & {
  caption?: string;
};

export const HudChainOfThoughtImage = memo(
  ({ className, children, caption, ...props }: HudChainOfThoughtImageProps) => (
    <div className={cn("mt-2 space-y-2", className)} {...props}>
      <div className="relative flex max-h-[22rem] items-center justify-center overflow-hidden rounded-lg bg-muted p-3">
        {children}
      </div>
      {caption && <p className="text-muted-foreground text-xs">{caption}</p>}
    </div>
  )
);

HudChainOfThought.displayName = "HudChainOfThought";
HudChainOfThoughtContent.displayName = "HudChainOfThoughtContent";
HudChainOfThoughtHeader.displayName = "HudChainOfThoughtHeader";
HudChainOfThoughtStep.displayName = "HudChainOfThoughtStep";
HudChainOfThoughtSearchResults.displayName = "HudChainOfThoughtSearchResults";
HudChainOfThoughtSearchResult.displayName = "HudChainOfThoughtSearchResult";
HudChainOfThoughtContent.displayName = "HudChainOfThoughtContent";
HudChainOfThoughtImage.displayName = "HudChainOfThoughtImage";