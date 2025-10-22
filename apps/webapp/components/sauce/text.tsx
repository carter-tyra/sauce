import { cn } from "@/lib/utils";

export function SauceText({ children, className, variant = "default" }: { children: React.ReactNode, className?: string, variant?: "default" | "uppercase" }) {
  return (
    <p className={cn("text-foreground-secondary font-mono tracking-[-0.03em]", className, variant === "uppercase" && "text-[11px] uppercase")}>
      {children}
    </p>
  )
}