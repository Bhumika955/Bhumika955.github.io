import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "../components/Hero";
import ProjectCard from "../components/ProjectCard";
import Timeline from "../components/Timeline";
import ContactBand from "../components/ContactBand";
import { Reveal, SplitText } from "../components/Motion";
import { experience, profile, projects, skills } from "../lib/content";
import { tints } from "../lib/tints";

const featuredSlugs = ["rentless", "interviewiq", "talentai-nexus"];
const previewGroups = ["Frontend", "Backend", "Database", "Auth, APIs and AI"];

export default function Home() {
  const featured = featuredSlugs.map((s) => projects.find((p) => p.slug === s)!);

  return (
    <>
      <Hero />

      {/* Featured projects */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(2.6rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            <SplitText text="Selected work" inView />
          </h2>
          <Link href="/projects/" className="group inline-flex items-center gap-2 text-lg font-medium">
            <span className="link-draw">All projects</span>
            <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="mt-16 grid gap-x-8 gap-y-20 lg:grid-cols-12">
          <ProjectCard p={featured[0]} span="12" />
          <ProjectCard p={featured[1]} span="6" />
          <ProjectCard p={featured[2]} span="6" />
        </div>
      </section>

      {/* About preview */}
      <section className="bg-sage-soft/60">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="font-display text-[clamp(2.2rem,4.6vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">
              Frontend is where I started. Full stack is where I&apos;m headed.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <p className="text-xl leading-relaxed">
              I came to web development through React, and my first internships were about interfaces: a doctor search app, then dashboards and wallet screens. Lately I&apos;ve been working on the other half too, with APIs, databases and auth, on a real product at Quest Digiflex.
            </p>
            <dl className="mt-8 divide-y divide-sage-deep/20 border-y border-sage-deep/20">
              {[
                ["Based in", "Indore, Madhya Pradesh"],
                ["Studied", "B.Tech CSE, CGPA 8.34"],
                ["Right now", "MERN Full Stack intern at Quest Digiflex"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 py-3.5">
                  <dt className="text-sage-deep">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <Link href="/about/" className="group mt-8 inline-flex items-center gap-2 text-lg font-medium">
              <span className="link-draw">More about me</span>
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Skills preview */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-xl font-display text-[clamp(2.2rem,4.6vw,4rem)] font-extrabold leading-[1] tracking-[-0.035em]">
            <SplitText text="What I build with" inView />
          </h2>
          <Link href="/skills/" className="group inline-flex items-center gap-2 text-lg font-medium">
            <span className="link-draw">Where I used each one</span>
            <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="mt-12 divide-y divide-line border-y border-line">
          {skills
            .filter((g) => previewGroups.includes(g.group))
            .map((g) => (
              <Reveal key={g.group}>
                <div className="grid gap-3 py-7 md:grid-cols-[220px_1fr] md:gap-10">
                  <p className="flex items-center gap-3 text-lg font-semibold">
                    <span className={`h-3 w-3 rounded-full ${tints[g.tint].solid}`} aria-hidden />
                    {g.group}
                  </p>
                  <ul className="flex flex-wrap gap-x-7 gap-y-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    {g.items.map((s) => (
                      <li key={s.name} className="transition-colors hover:text-lav-deep">
                        {s.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
        </div>
      </section>

      {/* Experience preview */}
      <section className="bg-lav-soft/60">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 lg:grid-cols-[1fr_1.5fr] lg:gap-24">
          <div>
            <h2 className="font-display text-[clamp(2.2rem,4.6vw,4rem)] font-extrabold leading-[1] tracking-[-0.035em]">
              <SplitText text="Where I've worked" inView />
            </h2>
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-mute">Three internships, 8+ months, from a first Next.js app to a full stack product.</p>
            <Link href="/experience/" className="group mt-8 inline-flex items-center gap-2 text-lg font-medium">
              <span className="link-draw">Full experience</span>
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <Timeline jobs={experience} compact />
        </div>
      </section>

      <ContactBand />
      <span className="sr-only">{profile.name}</span>
    </>
  );
}
