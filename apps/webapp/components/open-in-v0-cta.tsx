import { cn } from "@/lib/utils"
import { HudButton } from "@/registry/sauce/ui/hud-button"

export function OpenInV0Cta({ className }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "group bg-surface text-surface-foreground relative flex flex-col gap-2  p-6 text-xs border border-border border-dashed",
        className
      )}
    >
      <div className="text-base leading-tight font-semibold text-balance group-hover:underline text-primary/90">
        Deploy your shadcn/ui app on Vercel
      </div>
      <div className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
        Trusted by <span className="text-primary/90 font-mono tracking-[-0.03em] text-xs">OpenAI, Sonos, Adobe, and more.</span>
      </div>
      <div className="text-muted-foreground">
        Vercel provides tools and infrastructure to deploy apps and features at
        scale.
      </div>
      <HudButton size="sm" className="mt-2 w-fit bg-black/95" variant="bracketed">
        Deploy Now
      </HudButton>
      <a
        href="https://vercel.com/new?utm_source=shadcn_site&utm_medium=web&utm_campaign=docs_cta_deploy_now_callout"
        target="_blank"
        rel="noreferrer"
        className="absolute inset-0"
      >
        <span className="sr-only">Deploy to Vercel</span>
      </a>
    </div>
  )
}