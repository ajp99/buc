import { cn } from "@/lib/utils";

export type BlobTone = "sun" | "coral" | "teal" | "leaf" | "sky" | "primary";

const FILL: Record<BlobTone, string> = {
  sun: "fill-sun-soft",
  coral: "fill-coral-soft",
  teal: "fill-teal-soft",
  leaf: "fill-leaf-soft",
  sky: "fill-sky-soft",
  primary: "fill-primary-soft",
};

const DOT: Record<BlobTone, string> = {
  sun: "fill-sun",
  coral: "fill-coral",
  teal: "fill-teal",
  leaf: "fill-leaf",
  sky: "fill-sky",
  primary: "fill-primary",
};

/** Decorative organic shape with a few confetti dots; sits behind illustrations. */
export function Blob({ tone = "sun", className }: { tone?: BlobTone; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden className={cn("pointer-events-none", className)}>
      <path
        className={FILL[tone]}
        d="M47.5,-58.9C60.8,-46.3,70.2,-30.3,73.4,-12.9C76.6,4.5,73.5,23.3,63.6,37.6C53.7,51.9,37,61.7,18.9,67.7C0.8,73.7,-18.7,75.9,-35.2,69C-51.7,62.1,-65.2,46.1,-71.5,28C-77.8,9.9,-76.9,-10.3,-68.9,-26.6C-60.9,-42.9,-45.8,-55.3,-29.9,-66.9C-14,-78.5,2.7,-89.3,18.4,-86.8C34.1,-84.3,34.2,-71.5,47.5,-58.9Z"
        transform="translate(100 100)"
      />
      <circle className={DOT[tone]} cx="168" cy="38" r="6" />
      <circle className={DOT.primary} cx="30" cy="160" r="4" opacity="0.5" />
      <circle className={DOT[tone]} cx="178" cy="150" r="3" />
    </svg>
  );
}
