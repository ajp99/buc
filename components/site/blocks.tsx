import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, BookOpen, ClipboardCheck, ExternalLink, FileText, ImageIcon, MessageSquareText,
  NotebookPen, Pin, ScrollText, Smartphone, Trophy, Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { pick, site, type ApproachIcon, type Bilingual, type ResourceType, type Standard } from "@/content/site";
import { formatDate } from "@/lib/dates";
import type { Lang } from "@/lib/i18n";
import { courseHref } from "@/lib/site-nav";
import { cn } from "@/lib/utils";

import { Reveal } from "./reveal";
import { TILE_TONES } from "./tile-tones";

export { TILE_TONES };

type T = (key: string, vars?: Record<string, string | number>) => string;

/** Phones: horizontal snap row with the next card peeking; `sm` and up: grid (add grid-cols-*). */
export const SWIPE_ROW =
  "-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pt-1 pb-3 [scrollbar-width:none] sm:mx-0 sm:grid sm:overflow-visible sm:px-0 sm:pt-0 sm:pb-0";
export const SWIPE_ITEM = "w-[78%] shrink-0 snap-start sm:w-auto";

const APPROACH_ICONS: Record<ApproachIcon, typeof Users> = {
  users: Users, clipboard: ClipboardCheck, message: MessageSquareText, phone: Smartphone, book: BookOpen, trophy: Trophy,
};

const RESOURCE_ICONS: Record<ResourceType, typeof FileText> = { worksheet: NotebookPen, notes: FileText, sample: ScrollText };

export function PlaceholderBadge({ t }: { t: T }) {
  return <Badge variant="coral">{t("site.common.placeholder")}</Badge>;
}

export function CourseCard({ std, subjects, placeholder, lang, t, i, className }: {
  std: Standard; subjects: Bilingual[]; placeholder?: boolean; lang: string; t: T; i: number; className?: string;
}) {
  return (
    <Link
      href={courseHref(std)}
      className={cn("lift group grid gap-3 rounded-2xl bg-background p-5 ring-1 ring-border focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none", className)}
    >
      <div className="flex items-start justify-between gap-2">
        <span className={cn("grid size-14 place-content-center rounded-2xl font-heading text-xl font-bold text-primary", TILE_TONES[i % TILE_TONES.length])}>
          {std}
        </span>
        {placeholder && <PlaceholderBadge t={t} />}
      </div>
      <h3 className="text-lg">{t("site.nav.std", { n: std })}</h3>
      <p className="text-muted-foreground">{subjects.map((s) => pick(lang, s)).join(" · ")}</p>
      <span className="inline-flex items-center gap-1 font-heading text-sm font-semibold text-primary">
        {t("site.cta.learnMore")} <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

export function ApproachGrid({ lang, reveal, swipeOnPhone }: { lang: string; reveal?: boolean; swipeOnPhone?: boolean }) {
  const Wrap = reveal ? Reveal : "div";
  return (
    <Wrap
      {...(reveal ? { effect: "pop" as const, stagger: true } : {})}
      className={cn(swipeOnPhone ? SWIPE_ROW : "grid gap-4", "sm:grid-cols-2 lg:grid-cols-4")}
    >
      {site.approach.map((a, i) => {
        const Icon = APPROACH_ICONS[a.icon];
        return (
          <div key={a.title.en} className={cn("grid content-start gap-3 rounded-2xl bg-background p-5 ring-1 ring-border", swipeOnPhone && SWIPE_ITEM)}>
            <span className={cn("grid size-12 place-content-center rounded-2xl", TILE_TONES[i % TILE_TONES.length])}>
              <Icon aria-hidden className="size-6 text-primary" />
            </span>
            <h3 className="text-lg">{pick(lang, a.title)}</h3>
            <p className="text-muted-foreground">{pick(lang, a.text)}</p>
          </div>
        );
      })}
    </Wrap>
  );
}

export function sortedNotices() {
  return [...site.notices].sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.date.localeCompare(a.date));
}

const TAG_VARIANT = { admissions: "sun", holiday: "teal", event: "sky" } as const;

/** Notices as expandable rows (native details/summary: no JS). */
export function NoticeList({ notices, lang, t, openFirst }: {
  notices: ReturnType<typeof sortedNotices>; lang: Lang; t: T; openFirst?: boolean;
}) {
  if (!notices.length) return <p className="text-muted-foreground">{t("site.notices.none")}</p>;
  return (
    <ul className="grid gap-3">
      {notices.map((n, i) => (
        <li key={i}>
          <details open={openFirst && i === 0} className="group rounded-2xl bg-background p-4 ring-1 ring-border open:ring-primary/30">
            <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2">
              {n.pinned && (
                <Badge variant="default"><Pin aria-hidden />{t("site.notices.pinned")}</Badge>
              )}
              <Badge variant={TAG_VARIANT[n.tag]}>{t(`site.notices.tag.${n.tag}`)}</Badge>
              <time dateTime={n.date} className="text-sm text-muted-foreground">{formatDate(n.date, lang)}</time>
              <span className="basis-full font-heading font-semibold group-open:text-primary">{pick(lang, n.title)}</span>
            </summary>
            <p className="mt-2 text-muted-foreground">{pick(lang, n.text)}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}

/** A gallery photo, or a clearly marked colored tile while the photo is missing. */
export function PhotoTile({ src, caption, i, t, className, sizes }: {
  src: string | null; caption: string; i: number; t: T; className?: string; sizes?: string;
}) {
  if (src) {
    return (
      <Image src={src} alt={caption} width={800} height={600} sizes={sizes ?? "(min-width: 1024px) 25vw, 50vw"} loading="lazy"
        className={cn("h-auto w-full rounded-2xl object-cover", className)} />
    );
  }
  return (
    <div className={cn("grid aspect-[4/3] w-full place-content-center gap-2 rounded-2xl p-4 text-center", TILE_TONES[i % TILE_TONES.length], className)}>
      <ImageIcon aria-hidden className="mx-auto size-8 text-primary/60" />
      <span className="text-sm text-muted-foreground">{caption}</span>
      <span className="sr-only">{t("site.common.photoSoon")}</span>
    </div>
  );
}

export function ResourceCard({ r, lang, t, i, className }: { r: (typeof site.resources)[number]; lang: string; t: T; i: number; className?: string }) {
  const Icon = RESOURCE_ICONS[r.type];
  return (
    <div className={cn("grid content-start gap-3 rounded-2xl bg-background p-5 ring-1 ring-border", className)}>
      <div className="flex items-start justify-between gap-2">
        <span className={cn("grid size-12 place-content-center rounded-2xl", TILE_TONES[i % TILE_TONES.length])}>
          <Icon aria-hidden className="size-6 text-primary" />
        </span>
        <Badge variant="secondary">{t(`site.resources.type.${r.type}`)}</Badge>
      </div>
      <h3 className="text-lg">{pick(lang, r.title)}</h3>
      <p className="text-sm text-muted-foreground">{`${t("site.nav.std", { n: r.std })} · ${pick(lang, r.subject)}`}</p>
      {r.url ? (
        <a href={r.url} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline", size: "sm", className: "justify-self-start" })}>
          {t("site.resources.open")} <ExternalLink aria-hidden />
        </a>
      ) : (
        <span className="text-sm text-muted-foreground italic">{t("site.resources.soon")}</span>
      )}
    </div>
  );
}
