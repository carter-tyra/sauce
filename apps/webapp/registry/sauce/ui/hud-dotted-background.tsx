import * as React from "react";
import { cn } from "@/lib/utils";

export interface HudDottedBackgroundProps {
    className?: string;
    color?: string;
    density?: "dense" | "normal" | "sparse";
}

const HudDottedBackground: React.FC<HudDottedBackgroundProps> = ({ className, color, density = "normal" }) => {
    return (
        <div className={cn("relative", className)}>
            <div className={`absolute inset-0 bg-[radial-gradient(circle_at_${density === "dense" ? "1px_1px" : density === "normal" ? "2px_2px" : "4px_4px"},_${color}_1px,transparent_0)]`} />
        </div>
    )
}

HudDottedBackground.displayName = "HudDottedBackground"

export { HudDottedBackground }