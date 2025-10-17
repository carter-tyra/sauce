/** biome-ignore-all lint/performance/noImgElement: "ai-elements is framework agnostic" */
/** biome-ignore-all lint/nursery/useImageSize: "size will be handled by props" */

import { cn } from "@/lib/utils";
import type { Experimental_GeneratedImage } from "ai";

export type HudImageProps = Experimental_GeneratedImage & {
  className?: string;
  alt?: string;
};

export const HudImage = ({
  base64,
  uint8Array,
  mediaType,
  ...props
}: HudImageProps) => (
  <img
    {...props}
    alt={props.alt}
    className={cn(
      "h-auto max-w-full overflow-hidden rounded-md",
      props.className
    )}
    src={`data:${mediaType};base64,${base64}`}
  />
);