import {
    HudAvatar,
    HudAvatarFallback,
    HudAvatarImage,
  } from "@/registry/sauce/ui/hud-avatar";
  import { cn } from "@/lib/utils";
  import type { UIMessage } from "ai";
  import { cva, type VariantProps } from "class-variance-authority";
  import type { ComponentProps, HTMLAttributes } from "react";
  
  export type HudMessageProps = HTMLAttributes<HTMLDivElement> & {
    from: UIMessage["role"];
  };
  
  export const HudMessage = ({ className, from, ...props }: HudMessageProps) => (
    <div
      className={cn(
        "group flex w-full items-end justify-end gap-2 py-4",
        from === "user" ? "is-user" : "is-assistant flex-row-reverse justify-end",
        className
      )}
      {...props}
    />
  );
  
  const hudMessageContentVariants = cva(
    "is-user:dark flex flex-col gap-2 overflow-hidden rounded-lg text-sm",
    {
      variants: {
        variant: {
          contained: [
            "max-w-[80%] px-4 py-3",
            "group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground",
            "group-[.is-assistant]:bg-secondary group-[.is-assistant]:text-foreground",
          ],
          flat: [
            "group-[.is-user]:max-w-[80%] group-[.is-user]:bg-secondary group-[.is-user]:px-4 group-[.is-user]:py-3 group-[.is-user]:text-foreground",
            "group-[.is-assistant]:text-foreground",
          ],
        },
      },
      defaultVariants: {
        variant: "contained",
      },
    }
  );
  
  export type HudMessageContentProps = HTMLAttributes<HTMLDivElement> &
    VariantProps<typeof hudMessageContentVariants>;
  
  export const HudMessageContent = ({
    children,
    className,
    variant,
    ...props
  }: HudMessageContentProps) => (
    <div
      className={cn(hudMessageContentVariants({ variant, className }))}
      {...props}
    >
      {children}
    </div>
  );
  
  export type HudMessageAvatarProps = ComponentProps<typeof HudAvatar> & {
    src: string;
    name?: string;
  };
  
  export const HudMessageAvatar = ({
    src,
    name,
    className,
    ...props
  }: HudMessageAvatarProps) => (
    <HudAvatar className={cn("size-8 ring-1 ring-border", className)} {...props}>
      <HudAvatarImage alt="" className="mt-0 mb-0" src={src} />
      <HudAvatarFallback>{name?.slice(0, 2) || "ME"}</HudAvatarFallback>
    </HudAvatar>
  );