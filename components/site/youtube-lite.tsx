"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { useT } from "@/components/i18n-provider";

/** Thumbnail until tapped; only then loads the YouTube player (saves mobile data). */
export function YoutubeLite({ id, title }: { id: string; title: string }) {
  const t = useT();
  const [play, setPlay] = useState(false);
  if (play) {
    return (
      <iframe
        className="aspect-video w-full rounded-2xl"
        src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }
  return (
    <button
      type="button"
      onClick={() => setPlay(true)}
      aria-label={t("site.home.videoPlay")}
      data-cursor={t("site.cursor.play")}
      className="group relative aspect-video w-full overflow-hidden rounded-2xl bg-foreground"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- remote thumbnail, no optimizer config needed */}
      <img src={`https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`} alt="" loading="lazy" className="size-full object-cover opacity-80" />
      <span className="absolute inset-0 grid place-content-center">
        <span className="press grid size-16 place-content-center rounded-full bg-coral text-white shadow-xl group-hover:scale-105">
          <Play aria-hidden className="size-7 fill-current" />
        </span>
      </span>
    </button>
  );
}
