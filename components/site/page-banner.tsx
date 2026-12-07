import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BlobTone } from "./blob";
import { Illustration, type IllustrationName } from "./illustration";

export type Crumb = { label: string; href?: string };

const BG: Record<BlobTone, string> = {
  sun: "bg-sun-soft/70",
  coral: "bg-coral-soft/60",
  teal: "bg-teal-soft/60",
  leaf: "bg-leaf-soft/60",
  sky: "bg-sky-soft/70",
  primary: "bg-primary-soft",
};

/** Colored header for inner public pages: breadcrumb, title, one-line intro, illustration. */
export function PageBanner({
  title,
  intro,
  crumbs,
  illustration,
  tone = "sun",
  crumbsLabel,
}: {
  title: string;
  intro?: string;
  crumbs: Crumb[];
  illustration: IllustrationName;
  tone?: BlobTone;
  crumbsLabel: string;
}) {
  return (
    <header className={cn(BG[tone], "overflow-hidden")}>
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-8 sm:grid-cols-[1fr_auto] sm:px-6 sm:py-12">
        <div className="grid gap-3">
          <nav aria-label={crumbsLabel}>
            <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-1">
                  {i > 0 && <ChevronRight aria-hidden className="size-3.5" />}
                  {c.href ? (
                    <Link href={c.href} className="hover:text-primary hover:underline">{c.label}</Link>
                  ) : (
                    <span aria-current="page" className="font-semibold text-foreground">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="text-3xl sm:text-4xl">{title}</h1>
          {intro && <p className="max-w-xl text-base text-muted-foreground sm:text-lg">{intro}</p>}
        </div>
        <Illustration name={illustration} tone={tone === "sun" ? "primary" : "sun"} className="mx-auto w-48 sm:w-64" />
      </div>
    </header>
  );
}
