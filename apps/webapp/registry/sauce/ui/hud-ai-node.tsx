import {
    HudCard,
    HudCardContent,
    HudCardDescription,
    HudCardFooter,
    HudCardHeader,
    HudCardTitle,
    HudCardAction,
  } from "@/registry/sauce/ui/hud-card";
  import { cn } from "@/lib/utils";
  import { Handle, Position } from "@xyflow/react";
  import type { ComponentProps } from "react";
  
  export type NodeProps = ComponentProps<typeof HudCard> & {
    handles: {
      target: boolean;
      source: boolean;
    };
  };
  
  export const Node = ({ handles, className, ...props }: NodeProps) => (
    <HudCard
      className={cn(
        "node-container relative size-full h-auto w-sm gap-0 rounded-md p-0",
        className
      )}
      {...props}
    >
      {handles.target && <Handle position={Position.Left} type="target" />}
      {handles.source && <Handle position={Position.Right} type="source" />}
      {props.children}
    </HudCard>
  );
  
  export type NodeHeaderProps = ComponentProps<typeof HudCardHeader>;
  
  export const NodeHeader = ({ className, ...props }: NodeHeaderProps) => (
    <HudCardHeader
      className={cn("gap-0.5 rounded-t-md border-b bg-secondary p-3!", className)}
      {...props}
    />
  );
  
  export type NodeTitleProps = ComponentProps<typeof HudCardTitle>;
  
  export const NodeTitle = (props: NodeTitleProps) => <HudCardTitle {...props} />;
  
  export type NodeDescriptionProps = ComponentProps<typeof HudCardDescription>;
  
  export const NodeDescription = (props: NodeDescriptionProps) => (
    <HudCardDescription {...props} />
  );
  
  export type NodeActionProps = ComponentProps<typeof HudCardAction>;
  
  export const NodeAction = (props: NodeActionProps) => <HudCardAction {...props} />;
  
  export type NodeContentProps = ComponentProps<typeof HudCardContent>;
  
  export const NodeContent = ({ className, ...props }: NodeContentProps) => (
    <HudCardContent className={cn("p-3", className)} {...props} />
  );
  
  export type NodeFooterProps = ComponentProps<typeof HudCardFooter>;
  
  export const NodeFooter = ({ className, ...props }: NodeFooterProps) => (
    <HudCardFooter
      className={cn("rounded-b-md border-t bg-secondary p-3!", className)}
      {...props}
    />
  );