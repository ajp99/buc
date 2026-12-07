"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useT } from "@/components/i18n-provider";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const t = useT();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label={t("site.cta.backToTop")}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cn(
        "press fixed bottom-24 right-4 z-40 grid size-11 place-content-center rounded-full bg-background text-primary shadow-lg ring-1 ring-border transition-opacity sm:right-6",
        show ? "opacity-100" : "pointer-events-none opacity-0",
      )}
      tabIndex={show ? 0 : -1}
    >
      <ArrowUp aria-hidden className="size-5" />
    </button>
  );
}
