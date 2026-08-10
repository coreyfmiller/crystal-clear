import { cn } from "@/lib/utils"

export function CrystalMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("h-8 w-8", className)}
      fill="none"
      aria-hidden="true"
    >
      <path d="M32 4 20 24l12 36 12-36z" fill="var(--color-accent)" />
      <path d="M32 4 20 24h24z" fill="var(--color-primary)" opacity="0.85" />
      <path d="M32 4v56l12-36z" fill="var(--color-primary)" opacity="0.55" />
      <path
        d="M50 12l1.6 3.6L55 17l-3.4 1.4L50 22l-1.6-3.6L45 17l3.4-1.4z"
        fill="var(--color-accent)"
      />
    </svg>
  )
}

export function Logo({
  className,
  variant = "dark",
}: {
  className?: string
  variant?: "dark" | "light"
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <CrystalMark />
      <div className="leading-none">
        <div
          className={cn(
            "font-serif text-lg font-bold tracking-tight",
            variant === "light" ? "text-primary-foreground" : "text-primary",
          )}
        >
          Crystal Clear
        </div>
        <div
          className={cn(
            "text-[0.7rem] font-medium uppercase tracking-[0.18em]",
            variant === "light" ? "text-primary-foreground/70" : "text-accent",
          )}
        >
          Cleaning Co.
        </div>
      </div>
    </div>
  )
}
