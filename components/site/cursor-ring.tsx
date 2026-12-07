"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE = "a, button, summary, [role='button'], select, label[for], [data-cursor]";

/**
 * Decorative ring that trails the (still visible) system cursor. Grows over clickable things and
 * shows a short label from `data-cursor`. Desktop pointers only; off with reduced motion.
 */
export function CursorRing() {
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<{ hover: boolean; label: string | null; visible: boolean; down: boolean }>({
    hover: false, label: null, visible: false, down: false,
  });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !calm.matches);
    update();
    fine.addEventListener("change", update);
    calm.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      calm.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let frame = 0;

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.22;
      pos.y += (target.y - pos.y) * 0.22;
      if (ring.current) ring.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      frame = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      setState((s) => (s.visible ? s : { ...s, visible: true }));
    };
    const onOver = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.(INTERACTIVE);
      const label = el?.getAttribute("data-cursor") || null;
      setState((s) => (s.hover === !!el && s.label === label ? s : { ...s, hover: !!el, label }));
    };
    const onLeave = () => setState((s) => ({ ...s, visible: false }));
    const onDown = () => setState((s) => ({ ...s, down: true }));
    const onUp = () => setState((s) => ({ ...s, down: false }));

    frame = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div ref={ring} aria-hidden className="pointer-events-none fixed top-0 left-0 z-[100]">
      <div
        data-hover={state.hover ? "" : undefined}
        data-label={state.label ? "" : undefined}
        className={[
          "cursor-ring grid -translate-x-1/2 -translate-y-1/2 place-content-center rounded-full font-heading text-xs font-bold whitespace-nowrap",
          state.visible ? "opacity-100" : "opacity-0",
          state.down ? "scale-75" : "scale-100",
        ].join(" ")}
      >
        {state.label}
      </div>
    </div>
  );
}
