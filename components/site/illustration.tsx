import Image from "next/image";
import { cn } from "@/lib/utils";
import { Blob, type BlobTone } from "./blob";

// Hand-downloaded from undraw.co (license: free commercial use, no attribution) — see public/undraw/CREDITS.md.
export const ILLUSTRATIONS = [
  "hero", "about", "courses", "admissions", "faq", "resources", "notices", "gallery", "careers",
  "contact", "legal", "demo", "coming-soon", "not-found", "error", "offline", "empty",
] as const;
export type IllustrationName = (typeof ILLUSTRATIONS)[number];

/** unDraw scene on a playful color blob. Decorative unless `alt` is given. */
export function Illustration({
  name,
  tone = "sun",
  alt = "",
  priority,
  className,
}: {
  name: IllustrationName;
  tone?: BlobTone;
  alt?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("relative isolate grid place-items-center", className)}>
      <Blob tone={tone} className="absolute inset-0 -z-10 size-full scale-110" />
      <Image
        src={`/undraw/${name}.svg`}
        alt={alt}
        width={480}
        height={360}
        priority={priority}
        className="h-auto w-full max-w-[85%] object-contain"
      />
    </div>
  );
}
