import { ArrowUpRight } from "lucide-react";
import { Github, Linkedin } from "./Icons";
import { Reveal } from "./Motion";
import { profile } from "../lib/content";

export default function ContactBand({ heading = "If you're hiring, or just curious about something I built, write to me." }: { heading?: string }) {
  return (
    <section className="px-5 pb-24 pt-8">
      <Reveal>
        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-peach-soft p-8 sm:p-14 lg:p-20">
          <h2 className="max-w-4xl font-display text-[clamp(2.2rem,5.6vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.035em]">{heading}</h2>
          <p className="mt-6 text-lg text-peach-deep">{profile.status}.</p>
          <a
            href={`mailto:${profile.email}`}
            className="link-draw mt-8 inline-flex items-center gap-3 break-all font-display text-2xl font-bold tracking-tight sm:text-4xl"
          >
            {profile.email}
            <ArrowUpRight className="shrink-0" size={32} />
          </a>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 font-medium text-paper transition-transform hover:-translate-y-0.5">
              <Linkedin size={18} /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 rounded-full border border-ink/30 px-6 py-3.5 font-medium transition-colors hover:border-ink hover:bg-paper/60">
              <Github size={18} /> GitHub
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
