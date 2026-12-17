"use client";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Motion";
import { tints } from "../lib/tints";
import { projects, type Job } from "../lib/content";

export default function Timeline({ jobs, compact = false }: { jobs: Job[]; compact?: boolean }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <ol ref={ref} className="relative space-y-12 pl-8 sm:pl-12">
      <span className="absolute bottom-2 left-[7px] top-2 w-px bg-ink/10 sm:left-[11px]" aria-hidden />
      <motion.span style={{ scaleY }} className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-ink sm:left-[11px]" aria-hidden />

      {jobs.map((j) => {
        const t = tints[j.tint];
        return (
          <li key={j.company} className="relative">
            <span className={`absolute -left-8 top-2 grid h-4 w-4 place-items-center rounded-full border-2 border-ivory sm:-left-12 sm:h-6 sm:w-6 ${t.solid}`} aria-hidden>
              {j.current && <i className={`h-1.5 w-1.5 rounded-full ${t.dot}`} />}
            </span>
            <Reveal>
              <div className={compact ? "" : "grid gap-6 md:grid-cols-[220px_1fr] md:gap-12"}>
                <div>
                  <p className="font-medium text-mute">{j.period}</p>
                  {!compact && <p className="mt-1 text-sm text-mute">{j.place}</p>}
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">{j.role}</h3>
                  <p className={`mt-1 text-lg font-medium ${t.deep}`}>{j.company}</p>

                  {compact ? (
                    <p className="mt-3 max-w-xl leading-relaxed text-mute">{j.summary}</p>
                  ) : (
                    <>
                      <ul className="mt-5 space-y-3">
                        {j.points.map((p) => (
                          <li key={p} className="flex max-w-2xl gap-3 leading-relaxed text-ink/85">
                            <span className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${t.dot}`} />
                            {p}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {j.stack.map((s) => (
                          <span key={s} className={`rounded-full px-3 py-1 text-xs font-medium ${t.soft} ${t.deep}`}>
                            {s}
                          </span>
                        ))}
                      </div>
                      {j.project && (
                        <Link href={`/projects/${j.project}/`} className="link-draw mt-6 inline-flex items-center gap-1.5 font-medium">
                          Read the {projects.find((p) => p.slug === j.project)?.title} case study <ArrowUpRight size={18} />
                        </Link>
                      )}
                    </>
                  )}
                </div>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
