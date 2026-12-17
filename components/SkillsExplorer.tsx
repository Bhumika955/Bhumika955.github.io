"use client";
import { useState } from "react";
import { Reveal } from "./Motion";
import { skills } from "../lib/content";
import { tints } from "../lib/tints";

export default function SkillsExplorer() {
  const [active, setActive] = useState<{ name: string; usedIn: string; tint: keyof typeof tints } | null>(null);
  const t = active ? tints[active.tint] : tints.lav;

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-20">
      <div className="divide-y divide-line border-y border-line">
        {skills.map((g) => {
          const gt = tints[g.tint];
          return (
            <Reveal key={g.group}>
              <div className="grid gap-4 py-8 md:grid-cols-[190px_1fr] md:gap-10">
                <h2 className="flex items-center gap-3 font-display text-2xl font-bold tracking-tight">
                  <span className={`h-3 w-3 rounded-full ${gt.solid}`} aria-hidden />
                  {g.group}
                </h2>
                <ul className="flex flex-wrap gap-x-3 gap-y-3">
                  {g.items.map((s) => {
                    const on = active?.name === s.name;
                    return (
                      <li key={s.name}>
                        <button
                          onMouseEnter={() => setActive({ ...s, tint: g.tint })}
                          onFocus={() => setActive({ ...s, tint: g.tint })}
                          onClick={() => setActive({ ...s, tint: g.tint })}
                          aria-pressed={on}
                          className={`rounded-full border px-5 py-2.5 text-[17px] font-medium transition-all duration-300 hover:-translate-y-0.5 ${
                            on ? `${gt.soft} ${gt.border} ${gt.deep}` : "border-ink/15 hover:border-ink/40"
                          }`}
                        >
                          {s.name}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start" aria-live="polite">
        <div className={`rounded-[2rem] p-8 transition-colors duration-500 ${t.soft}`}>
          <p className="text-sm text-mute">Where I used it</p>
          <p className="mt-3 min-h-[2.5rem] font-display text-3xl font-bold leading-tight tracking-tight">{active ? active.name : "Pick a skill"}</p>
          <p className={`mt-4 min-h-[4.5rem] leading-relaxed ${active ? "text-ink/85" : "text-mute"}`}>
            {active ? active.usedIn : "Hover or tap any skill to see the projects and internships where I have actually used it."}
          </p>
        </div>
      </aside>
    </div>
  );
}
