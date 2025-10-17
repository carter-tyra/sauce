"use client";

import { HudCodeBlock, HudCodeBlockCopyButton } from "@/registry/sauce/ui/hud-code-block";

const code = `function MyComponent(props) {
  return (
    <div>
      <h1>Hello, {props.name}!</h1>
      <p>This is an example React component.</p>
    </div>
  );
}`;

const HudAiCodeBlockDarkDemo = () => (
  <div className="dark">
    <HudCodeBlock code={code} language="jsx">
      <HudCodeBlockCopyButton
        onCopy={() => console.log("Copied code to clipboard")}
        onError={() => console.error("Failed to copy code to clipboard")}
      />
    </HudCodeBlock>
  </div>
);

export default HudAiCodeBlockDarkDemo;