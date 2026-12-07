import Image from "next/image";
import { cn } from "@/lib/utils";
import { pick, site } from "@/content/site";

export function Logo({ lang, showName = true, className }: { lang: string; showName?: boolean; className?: string }) {
  const name = pick(lang, site.brand.name);
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      {site.brand.logo ? (
        <Image src={site.brand.logo} alt={showName ? "" : name} width={40} height={40} className="size-10 shrink-0 object-contain" />
      ) : (
        <span
          aria-hidden={showName}
          aria-label={showName ? undefined : name}
          className="grid size-10 shrink-0 place-content-center rounded-2xl bg-primary font-heading text-sm font-bold text-primary-foreground shadow-sm shadow-primary/30 ring-4 ring-sun/60"
        >
          {site.brand.monogram}
        </span>
      )}
      {showName && <span className="font-heading text-base leading-tight font-bold text-foreground sm:whitespace-nowrap">{name}</span>}
    </span>
  );
}
