import { GalleryVerticalEnd } from "lucide-react"

import { LoginForm } from "@/registry/sauce/blocks/login-03/components/login-form"

export default function LoginPage() {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <a
          href="#"
          className="text-foreground-secondary flex items-center gap-2 self-center font-mono text-xs tracking-[-0.03em]"
        >
          <div className="bg-foreground text-background flex size-6 items-center justify-center rounded-md">
            <GalleryVerticalEnd className="text-foreground-secondary size-4 tracking-[-0.03em]" />
          </div>
          Acme Inc.
        </a>
        <LoginForm />
      </div>
    </div>
  )
}
