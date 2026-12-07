"use client";

import { useEffect, useRef } from "react";

export type RevealEffect = "up" | "pop" | "left" | "right";

/**
 * Scroll-in animation, played once. Server HTML stays visible; only elements still below the
 * fold are hidden after hydration, so no-JS / reduced-motion visitors always see content.
 * With `stagger`, the direct children animate one after another.
 */
export function Reveal({
  effect = "up",
  stagger,
  as = "div",
  className,
  children,
  ...props
}: {
  effect?: RevealEffect;
  stagger?: boolean;
  as?: "div" | "ul";
  className?: string;
  children: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "className" | "children">) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    el.dataset.reveal = effect;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.shown = "";
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [effect]);

  const Tag = as as "div";
  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} data-stagger={stagger ? "" : undefined} className={className} {...props}>
      {children}
    </Tag>
  );
}
