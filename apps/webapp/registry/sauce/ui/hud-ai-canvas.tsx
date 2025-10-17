import { Background, ReactFlow, type ReactFlowProps } from "@xyflow/react";
import type { ReactNode } from "react";
import "@xyflow/react/dist/style.css";
import { HudControls } from "./hud-ai-controls";

type HudCanvasProps = ReactFlowProps & {
  children?: ReactNode;
};

export const HudCanvas = ({ children, ...props }: HudCanvasProps) => (
  <ReactFlow
    deleteKeyCode={["Backspace", "Delete"]}
    fitView
    panOnDrag={false}
    panOnScroll
    selectionOnDrag={true}
    zoomOnDoubleClick={false}
    {...props}
  >
    <Background bgColor="var(--sidebar)" />
    <HudControls />
    {children}
  </ReactFlow>
);