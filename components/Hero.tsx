"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { Github, Linkedin } from "./Icons";
import { SplitText } from "./Motion";
import HeroVisual from "./HeroVisual";
import { profile } from "../lib/content";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* editorial column lines */}
      <div className="pointer-events-none absolute inset-0 mx-auto hidden max-w-7xl grid-cols-4 px-5 lg:grid" aria-hidden>
        <i className="border-l border-line/70" />
        <i className="border-l border-line/70" />
        <i className="border-l border-line/70" />
        <i className="border-x border-line/70" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-36 lg:grid-cols-12 lg:pt-40">
        <div className="lg:col-span-7">
          <motion.p {...rise(0.1)} className="inline-flex items-center gap-2.5 rounded-full bg-sage-soft px-4 py-2 text-sm font-medium text-sage-deep">
            <span className="h-2 w-2 rounded-full bg-sage-deep" />
            {profile.status}
          </motion.p>

          <h1 className="mt-7 font-display text-[clamp(3.6rem,11.5vw,9rem)] font-extrabold leading-[0.88] tracking-[-0.045em]">
            <span className="block">
              <SplitText text="Bhumika" delay={0.15} />
            </span>
            <span className="block pl-[0.45em]">
              <SplitText text="Banke" delay={0.3} />
            </span>
          </h1>

          <motion.p {...rise(0.7)} className="mt-9 max-w-xl font-display text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
            I build web apps from the screen down to the database.
          </motion.p>
          <motion.p {...rise(0.8)} className="mt-4 max-w-lg text-lg leading-relaxed text-mute">
            MERN and Full Stack developer from Indore. Recent B.Tech graduate, currently interning at Quest Digiflex on a rental property platform.
          </motion.p>

          <motion.div {...rise(0.95)} className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/projects/" className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 font-medium text-paper transition-transform hover:-translate-y-0.5">
              View my work
              <ArrowDownRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </Link>
            <Link href="/about/" className="inline-flex items-center rounded-full border border-ink/20 px-7 py-4 font-medium transition-colors hover:border-ink hover:bg-lav-soft">
              About me
            </Link>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="grid h-[54px] w-[54px] place-items-center rounded-full border border-ink/20 transition-colors hover:border-ink hover:bg-sky-soft">
              <Linkedin size={20} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="grid h-[54px] w-[54px] place-items-center rounded-full border border-ink/20 transition-colors hover:border-ink hover:bg-peach-soft">
              <Github size={20} />
            </a>
          </motion.div>
        </div>

        <div className="lg:col-span-5">
          <div className="lg:-mr-10 lg:w-[110%] xl:-mr-16 xl:w-[118%]">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
