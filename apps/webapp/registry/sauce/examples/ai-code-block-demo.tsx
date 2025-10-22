import {
  HudCodeBlock,
  HudCodeBlockCopyButton,
} from "@/registry/sauce/ui/hud-ai-code-block"

export default function AiCodeBlockDemo() {
  const code = `function greet(name: string) {
  return \`Hello, \${name}!\`;
}

console.log(greet("World"));`

  return (
    <HudCodeBlock code={code} language="typescript" showLineNumbers>
      <HudCodeBlockCopyButton />
    </HudCodeBlock>
  )
}
