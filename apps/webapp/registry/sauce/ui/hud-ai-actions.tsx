"use client";

import { HudButton } from "@/registry/sauce/ui/hud-button";
import {
  HudTooltip,
  HudTooltipContent,
  HudTooltipProvider,
  HudTooltipTrigger,
} from "@/registry/sauce/ui/hud-tooltip";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

export type ActionsProps = ComponentProps<"div">;

export const Actions = ({ className, children, ...props }: ActionsProps) => (
  <div className={cn("flex items-center gap-1", className)} {...props}>
    {children}
  </div>
);

export type ActionProps = ComponentProps<typeof HudButton> & {
  tooltip?: string;
  label?: string;
};

export const Action = ({
  tooltip,
  children,
  label,
  className,
  variant = "ghost",
  size = "sm",
  ...props
}: ActionProps) => {
  const button = (
    <HudButton
      className={cn(
        "relative size-9 p-1.5 text-muted-foreground hover:text-foreground",
        className
      )}
      size={size}
      type="button"
      variant={variant}
      {...props}
    >
      {children}
      <span className="sr-only">{label || tooltip}</span>
    </HudButton>
  );

  if (tooltip) {
    return (
      <HudTooltipProvider>
        <HudTooltip>
          <HudTooltipTrigger asChild>{button}</HudTooltipTrigger>
          <HudTooltipContent>
            <p>{tooltip}</p>
          </HudTooltipContent>
        </HudTooltip>
      </HudTooltipProvider>
    );
  }

  return button;
};