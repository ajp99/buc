"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useLang, useT } from "@/components/i18n-provider";
import { pick, site } from "@/content/site";

/** Swipeable testimonial row (CSS scroll-snap) with prev/next buttons. */
export function Testimonials() {
  const t = useT();
  const lang = useLang();
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };
  const goTo = (i: number) => {
    const el = track.current;
    const item = el?.children[i] as HTMLElement | undefined;
    if (el && item) el.scrollTo({ left: item.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };
  // Active dot = the card whose left edge is nearest the track's left edge; at the end, the last one.
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) return setActive(el.children.length - 1);
    let best = 0;
    let bestDist = Infinity;
    Array.from(el.children).forEach((c, i) => {
      const d = Math.abs((c as HTMLElement).offsetLeft - el.offsetLeft - el.scrollLeft);
      if (d < bestDist) [best, bestDist] = [i, d];
    });
    setActive(best);
  };

  return (
    <div className="grid gap-4">
      <ul ref={track} onScroll={onScroll} data-cursor={t("site.cursor.swipe")} className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0">
        {site.testimonials.map((r, i) => (
          <li key={i} className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.75rem)]">
            <figure className="grid h-full content-between gap-4 rounded-2xl bg-background p-6 ring-1 ring-border">
              <div className="grid gap-3">
                <div className="flex items-center justify-between">
                  <span role="img" aria-label={t("site.testimonials.stars", { n: r.stars })} className="flex gap-0.5 text-sun">
                    {Array.from({ length: 5 }, (_, s) => (
                      <Star key={s} aria-hidden className={s < r.stars ? "size-5 fill-current" : "size-5 text-border"} />
                    ))}
                  </span>
                  <Quote aria-hidden className="size-7 text-primary/20" />
                </div>
                <blockquote className="text-lg">{pick(lang, r.quote)}</blockquote>
              </div>
              <figcaption className="flex items-center gap-3">
                <span aria-hidden className="grid size-10 place-content-center rounded-full bg-primary-soft font-heading text-sm font-bold text-primary">
                  {pick(lang, r.name).replace(/^\[[^\]]*\]\s*/, "").slice(0, 1)}
                </span>
                <span className="grid">
                  <span className="font-semibold">{pick(lang, r.name)}</span>
                  <span className="text-sm text-muted-foreground">{t("site.testimonials.parentOf", { n: r.std })}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between gap-2">
        <div role="group" aria-label={t("site.home.testimonialsTitle")} className="flex items-center">
          {site.testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={t("site.testimonials.goTo", { n: i + 1, total: site.testimonials.length })}
              aria-current={active === i ? "true" : undefined}
              className="group grid size-11 place-content-center"
            >
              <span
                className={
                  active === i
                    ? "h-2.5 w-7 rounded-full bg-primary transition-all"
                    : "size-2.5 rounded-full bg-primary/25 transition-all group-hover:bg-primary/50"
                }
              />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
        <button type="button" onClick={() => scroll(-1)} aria-label={t("site.testimonials.prev")} className="press grid size-11 place-content-center rounded-full bg-background ring-1 ring-border hover:bg-primary-soft">
          <ChevronLeft aria-hidden className="size-5" />
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label={t("site.testimonials.next")} className="press grid size-11 place-content-center rounded-full bg-background ring-1 ring-border hover:bg-primary-soft">
          <ChevronRight aria-hidden className="size-5" />
        </button>
        </div>
      </div>
    </div>
  );
}
