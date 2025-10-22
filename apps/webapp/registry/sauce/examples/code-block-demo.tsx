import {
  HudCodeBlock,
  HudCodeBlockCopyButton,
} from "@/registry/sauce/ui/hud-code-block"

const code = `function greet(name: string): void {
  console.log(\`Hello, \${name}!\`);
}

greet("World");`

export default function CodeBlockDemo() {
  return (
    <HudCodeBlock code={code} language="typescript" showLineNumbers>
      <HudCodeBlockCopyButton />
    </HudCodeBlock>
  )
}
