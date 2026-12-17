export type Tint = "sage" | "rose" | "lav" | "sky" | "peach";

// Full class names so Tailwind can see them.
export const tints: Record<Tint, { soft: string; solid: string; deep: string; dot: string; border: string }> = {
  sage: { soft: "bg-sage-soft", solid: "bg-sage", deep: "text-sage-deep", dot: "bg-sage-deep", border: "border-sage" },
  rose: { soft: "bg-rose-soft", solid: "bg-rose", deep: "text-rose-deep", dot: "bg-rose-deep", border: "border-rose" },
  lav: { soft: "bg-lav-soft", solid: "bg-lav", deep: "text-lav-deep", dot: "bg-lav-deep", border: "border-lav" },
  sky: { soft: "bg-sky-soft", solid: "bg-sky", deep: "text-sky-deep", dot: "bg-sky-deep", border: "border-sky" },
  peach: { soft: "bg-peach-soft", solid: "bg-peach", deep: "text-peach-deep", dot: "bg-peach-deep", border: "border-peach" },
};
