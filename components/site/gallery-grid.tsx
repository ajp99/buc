"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Dialog } from "@base-ui/react/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLang, useT } from "@/components/i18n-provider";
import { pick, site } from "@/content/site";
import { TILE_TONES } from "./tile-tones";

type Photo = (typeof site.gallery.photos)[number];

function Tile({ photo, i }: { photo: Photo; i: number }) {
  const lang = useLang();
  const caption = pick(lang, photo.caption);
  return photo.src ? (
    <Image src={photo.src} alt={caption} width={800} height={600} sizes="(min-width: 1024px) 33vw, 50vw" loading="lazy" className="h-auto w-full rounded-2xl object-cover" />
  ) : (
    <span className={`grid w-full place-content-center rounded-2xl p-4 text-center text-sm text-muted-foreground ${TILE_TONES[i % TILE_TONES.length]} ${i % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
      {caption}
    </span>
  );
}

/** Masonry grid (CSS columns) + full-screen swipeable lightbox. */
export function GalleryGrid({ photos }: { photos: Photo[] }) {
  const t = useT();
  const lang = useLang();
  const [index, setIndex] = useState<number | null>(null);
  const track = useRef<HTMLDivElement>(null);

  // Jump to the tapped photo when the viewer opens.
  useEffect(() => {
    if (index === null) return;
    const el = track.current;
    if (el) el.scrollTo({ left: index * el.clientWidth, behavior: "instant" as ScrollBehavior });
  }, [index === null]); // eslint-disable-line react-hooks/exhaustive-deps

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };
  const onScroll = () => {
    const el = track.current;
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <>
      <ul className="columns-2 gap-3 sm:columns-3 [&>li]:mb-3">
        {photos.map((p, i) => (
          <li key={i} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={t("site.gallery.open", { n: i + 1 })}
              data-cursor={t("site.cursor.view")}
              className="lift block w-full rounded-2xl focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <Tile photo={p} i={i} />
            </button>
          </li>
        ))}
      </ul>

      <Dialog.Root open={index !== null} onOpenChange={(o) => !o && setIndex(null)}>
        <Dialog.Portal>
          <Dialog.Popup className="fixed inset-0 z-50 flex flex-col bg-foreground/95 text-white outline-none transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0">
            <div className="flex items-center justify-between p-3">
              <Dialog.Title className="px-2 text-sm">
                {index !== null && t("site.gallery.counter", { n: index + 1, total: photos.length })}
              </Dialog.Title>
              <Dialog.Close aria-label={t("site.common.close")} className="press grid size-11 place-content-center rounded-full hover:bg-white/10">
                <X aria-hidden className="size-6" />
              </Dialog.Close>
            </div>
            <div ref={track} onScroll={onScroll} className="flex flex-1 snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]">
              {photos.map((p, i) => (
                <figure key={i} className="grid w-full shrink-0 snap-center place-content-center gap-3 p-4">
                  <div className="mx-auto w-full max-w-3xl">
                    <Tile photo={p} i={i} />
                  </div>
                  <figcaption className="text-center text-sm text-white/80">{pick(lang, p.caption)}</figcaption>
                </figure>
              ))}
            </div>
            <div className="flex justify-center gap-3 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <button type="button" onClick={() => go(-1)} aria-label={t("site.gallery.prev")} className="press grid size-12 place-content-center rounded-full bg-white/10 hover:bg-white/20">
                <ChevronLeft aria-hidden className="size-6" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label={t("site.gallery.next")} className="press grid size-12 place-content-center rounded-full bg-white/10 hover:bg-white/20">
                <ChevronRight aria-hidden className="size-6" />
              </button>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
