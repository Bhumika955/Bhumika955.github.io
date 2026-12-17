"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import ProjectCard, { type Span } from "./ProjectCard";
import { projects, type Kind } from "../lib/content";

const filters: ("All" | Kind)[] = ["All", "Full Stack", "AI apps", "Frontend", "Web3"];

function spans(n: number): Span[] {
  // pairs alternate 7/5 and 5/7; an odd last project spans the full width
  return Array.from({ length: n }, (_, i) => {
    if (i === n - 1 && n % 2 === 1) return "12";
    const pair = Math.floor(i / 2);
    const first = i % 2 === 0;
    return (pair % 2 === 0 ? (first ? "7" : "5") : first ? "5" : "7") as Span;
  });
}

export default function ProjectsExplorer() {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const list = projects.filter((p) => f === "All" || p.kinds.includes(f));
  const sp = spans(list.length);

  return (
    <>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects">
        {filters.map((x) => {
          const n = x === "All" ? projects.length : projects.filter((p) => p.kinds.includes(x)).length;
          return (
            <button
              key={x}
              aria-pressed={f === x}
              onClick={() => setF(x)}
              className={`rounded-full border px-5 py-2.5 text-[15px] font-medium transition-colors ${
                f === x ? "border-ink bg-ink text-paper" : "border-ink/20 hover:border-ink hover:bg-lav-soft"
              }`}
            >
              {x} <span className={f === x ? "text-paper/60" : "text-mute"}>{n}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="mt-12 grid gap-x-8 gap-y-16 lg:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={sp[i] === "12" ? "lg:col-span-12" : sp[i] === "7" ? "lg:col-span-7" : "lg:col-span-5"}
            >
              <ProjectCard p={p} span={sp[i]} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
