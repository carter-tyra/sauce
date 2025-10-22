'use client';

import { RefObject, useRef } from 'react';
import Crosshair from '@/registry/sauce/ui/hud-crosshair-cursor';

export const HudCrosshairCursorDemo = () => {
const containerRef = useRef<HTMLDivElement>(null);


return (
  <div ref={containerRef as RefObject<HTMLDivElement>} style={{ height: '300px', overflow: 'hidden' }}>
    <Crosshair containerRef={containerRef as RefObject<HTMLElement>} color='#242424'/> 
  </div>
)
};