import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDialog,
  HudDialogContent,
  HudDialogDescription,
  HudDialogHeader,
  HudDialogTitle,
  HudDialogTrigger,
} from "@/registry/sauce/ui/hud-dialog"

export function CodeViewer() {
  return (
    <HudDialog>
      <HudDialogTrigger asChild>
        <HudButton variant="secondary" className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">View code</HudButton>
      </HudDialogTrigger>
      <HudDialogContent>
        <HudDialogHeader>
          <HudDialogTitle className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase text-[12px]">View code</HudDialogTitle>
          <HudDialogDescription className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase text-[11px]">
            You can use the following code to start integrating your current
            prompt and settings into your application.
          </HudDialogDescription>
        </HudDialogHeader>
        <div className="grid gap-4">
          <div className=" bg-black p-6">
            <pre>
              <code className="grid gap-1 text-sm text-white [&_span]:h-4">
                <span>
                  <span className="text-sky-300 font-mono tracking-[-0.03em]">import</span> os
                </span>
                <span>
                  <span className="text-sky-300 font-mono tracking-[-0.03em]">import</span> openai
                </span>
                <span />
                <span>
                  openai.api_key = os.getenv(
                  <span className="text-green-300 font-mono tracking-[-0.03em]">
                    &quot;OPENAI_API_KEY&quot;
                  </span>
                  )
                </span>
                <span />
                <span>response = openai.Completion.create(</span>
                <span>
                  {" "}
                  model=
                  <span className="text-green-300 font-mono tracking-[-0.03em]">&quot;davinci&quot;</span>,
                </span>
                <span>
                  {" "}
                  prompt=<span className="text-amber-300 font-mono tracking-[-0.03em]">&quot;&quot;</span>,
                </span>
                <span>
                  {" "}
                  temperature=<span className="text-amber-300 font-mono tracking-[-0.03em]">0.9</span>,
                </span>
                <span>
                  {" "}
                  max_tokens=<span className="text-amber-300 font-mono tracking-[-0.03em]">5</span>,
                </span>
                <span>
                  {" "}
                  top_p=<span className="text-amber-300 font-mono tracking-[-0.03em]">1</span>,
                </span>
                <span>
                  {" "}
                  frequency_penalty=<span className="text-amber-300 font-mono tracking-[-0.03em]">0</span>,
                </span>
                <span>
                  {" "}
                  presence_penalty=<span className="text-green-300 font-mono tracking-[-0.03em]">0</span>,
                </span>
                <span>)</span>
              </code>
            </pre>
          </div>
          <div>
            <p className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase text-sm">
              Your API Key can be found here. You should use environment
              variables or a secret management tool to expose your key to your
              applications.
            </p>
          </div>
        </div>
      </HudDialogContent>
    </HudDialog>
  )
}
