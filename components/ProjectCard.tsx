import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Frame from "./Frame";
import { tints } from "../lib/tints";
import type { Project } from "../lib/content";

export type Span = "12" | "7" | "6" | "5";

const spanClass: Record<Span, string> = {
  "12": "lg:col-span-12",
  "7": "lg:col-span-7",
  "6": "lg:col-span-6",
  "5": "lg:col-span-5",
};

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

export default function ProjectCard({ p, span = "6" }: { p: Project; span?: Span }) {
  const t = tints[p.tint];
  const wide = span === "12";

  return (
    <Link
      href={`/projects/${p.slug}/`}
      className={`group relative grid gap-6 ${spanClass[span]} ${wide ? "lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-10" : ""}`}
    >
      <div className={`relative overflow-hidden rounded-[2rem] ${t.soft} ${wide ? "aspect-[16/10] lg:aspect-[16/9]" : span === "7" ? "aspect-[16/11]" : "aspect-[4/3]"}`}>
        <div
          className={`absolute left-[7%] top-[13%] w-[96%] transition-transform duration-700 ${ease} group-hover:-translate-x-1 group-hover:-translate-y-3 group-hover:-rotate-[0.8deg] group-hover:scale-[1.035]`}
        >
          <Frame slug={p.slug} view={0} screenshot={p.screenshots?.[0]} flat />
        </div>
        <span className="absolute left-5 top-5 rounded-full bg-paper/90 px-3 py-1 text-xs font-medium">{p.kinds[0]}</span>
        <span
          className={`absolute bottom-5 left-5 right-5 translate-y-[140%] rounded-full bg-ink px-4 py-2 text-center text-xs text-paper transition-transform duration-500 ${ease} group-hover:translate-y-0 group-focus-visible:translate-y-0 [@media(hover:none)]:translate-y-0`}
        >
          {p.role}
        </span>
      </div>

      <div>
        <div className="flex items-start justify-between gap-4">
          <h3 className={`font-display font-bold leading-tight tracking-tight ${wide ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl"}`}>{p.title}</h3>
          <span className={`mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/15 transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper`}>
            <ArrowUpRight size={20} className={`transition-transform duration-300 ${ease} group-hover:-translate-y-0.5 group-hover:translate-x-0.5`} />
          </span>
        </div>
        <p className="mt-3 max-w-lg text-lg leading-relaxed text-mute">{p.tagline}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {p.stack.slice(0, wide ? 7 : 4).map((s) => (
            <span key={s} className={`rounded-full px-3 py-1 text-xs font-medium ${t.soft} ${t.deep}`}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
