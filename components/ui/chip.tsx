import Link from "next/link";
import { cn } from "@/lib/utils";

const base =
  "press inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none";
const on = "border-primary bg-primary text-primary-foreground";
const off = "border-border bg-background text-foreground hover:border-primary/40 hover:bg-primary-soft";

/** Filter pill. Renders a link when `href` is set, otherwise a toggle button. */
export function Chip({
  active,
  href,
  className,
  children,
  ...props
}: React.ComponentProps<"button"> & { active?: boolean; href?: string }) {
  const cls = cn(base, active ? on : off, className);
  if (href) {
    return (
      <Link href={href} aria-current={active ? "page" : undefined} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" aria-pressed={active} className={cls} {...props}>
      {children}
    </button>
  );
}
