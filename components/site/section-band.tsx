import { cn } from "@/lib/utils";

const TINT = {
  white: "bg-background",
  primary: "bg-primary-soft/60",
  sun: "bg-sun-soft/60",
  teal: "bg-teal-soft/50",
  coral: "bg-coral-soft/50",
} as const;

/** Full-width page section; alternate tints between consecutive sections. */
export function SectionBand({
  tint = "white",
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & { tint?: keyof typeof TINT }) {
  return (
    <section className={cn(TINT[tint], "overflow-x-clip py-12 sm:py-16")} {...props}>
      <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6", className)}>{children}</div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="mb-8 grid max-w-2xl gap-2">
      {eyebrow && <p className="font-heading text-sm font-semibold tracking-wide text-primary uppercase">{eyebrow}</p>}
      <h2 className="text-2xl sm:text-3xl">{title}</h2>
      {intro && <p className="text-base text-muted-foreground">{intro}</p>}
    </div>
  );
}
