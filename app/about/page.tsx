import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Github, Linkedin } from "../../components/Icons";
import { Reveal, SplitText } from "../../components/Motion";
import ContactBand from "../../components/ContactBand";
import { approach, education, journey, profile } from "../../lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "Bhumika Banke: a computer science graduate from Bhopal building web apps across the whole stack.",
};

export default function AboutPage() {
  return (
    <>
      {/* Intro */}
      <header className="mx-auto grid max-w-7xl gap-16 px-5 pb-24 pt-40 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="font-display text-[clamp(3.2rem,9vw,7.5rem)] font-extrabold leading-[0.9] tracking-[-0.045em]">
            <SplitText text="Hi, I'm Bhumika." />
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-10 max-w-2xl font-display text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
              I&apos;m a computer science graduate from Bhopal, and I build web apps across the whole stack.
            </p>
            <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-ink/85">
              <p>
                I started with React and the frontend. My first internships were about interfaces: a doctor search app in Next.js, then dashboards and wallet screens at LabelLift. Over the last year I&apos;ve pushed further into the backend, with Node, Express, FastAPI, MongoDB and PostgreSQL, and into AI features using the Gemini and Groq APIs.
              </p>
              <p>
                Right now I&apos;m an intern at Quest Digiflex, working on RentLESS, a rental platform where a lot of the job is making business rules and screens agree with each other.
              </p>
            </div>
          </Reveal>
        </div>

        {/* a small composition of real facts */}
        <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:mx-0 lg:max-w-none">
          <Reveal>
            <div className="relative h-[430px]">
              <div className="absolute left-0 top-0 w-[72%] -rotate-3 rounded-[2rem] bg-sage-soft p-7 shadow-soft">
                <p className="text-sm text-sage-deep">Based in</p>
                <p className="mt-1 font-display text-2xl font-bold leading-tight">Indore, Madhya Pradesh</p>
              </div>
              <div className="absolute right-0 top-[27%] w-[70%] rotate-2 rounded-[2rem] bg-lav-soft p-7 shadow-soft">
                <p className="text-sm text-lav-deep">Studied</p>
                <p className="mt-1 font-display text-2xl font-bold leading-tight">B.Tech CSE, 2022 – 2026</p>
                <p className="mt-1 text-lav-deep">CGPA 8.34</p>
              </div>
              <div className="absolute bottom-0 left-[6%] w-[78%] -rotate-1 rounded-[2rem] bg-peach-soft p-7 shadow-soft">
                <p className="text-sm text-peach-deep">Right now</p>
                <p className="mt-1 font-display text-2xl font-bold leading-tight">MERN Full Stack intern at Quest Digiflex</p>
              </div>
            </div>
          </Reveal>
        </div>
      </header>

      {/* Journey */}
      <section className="border-y border-line bg-paper">
        <div className="mx-auto max-w-7xl px-5 py-24">
          <h2 className="font-display text-[clamp(2.2rem,4.6vw,4rem)] font-extrabold leading-none tracking-[-0.035em]">
            <SplitText text="How I got here" inView />
          </h2>
          <ol className="mt-14 divide-y divide-line border-y border-line">
            {journey.map((j) => (
              <li key={j.when}>
                <Reveal>
                  <div className="grid gap-3 py-9 md:grid-cols-[260px_1fr] md:gap-12">
                    <p className="font-display text-4xl font-extrabold tracking-tight text-lav-deep sm:text-5xl">{j.when}</p>
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight">{j.title}</h3>
                      <p className="mt-2 max-w-2xl text-lg leading-relaxed text-mute">{j.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Approach */}
      <section className="mx-auto max-w-7xl px-5 py-28">
        <h2 className="max-w-3xl font-display text-[clamp(2.2rem,4.6vw,4rem)] font-extrabold leading-none tracking-[-0.035em]">
          <SplitText text="How I like to build" inView />
        </h2>
        <div className="mt-16 grid gap-x-20 gap-y-14 md:grid-cols-2">
          {approach.map((a, i) => (
            <Reveal key={a.title} className={i % 2 === 1 ? "md:mt-24" : ""}>
              <h3 className="font-display text-3xl font-bold leading-tight tracking-tight">{a.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-mute">{a.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Education + interests */}
      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-28 lg:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-[2rem] bg-rose-soft p-8 sm:p-12">
            <h2 className="font-display text-3xl font-bold tracking-tight">Education</h2>
            <ul className="mt-8 space-y-7">
              {education.map((e) => (
                <li key={e.school}>
                  <p className="text-sm text-rose-deep">{e.years}</p>
                  <p className="mt-1 font-display text-xl font-bold leading-snug">{e.school}</p>
                  <p className="text-ink/80">{e.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="h-full rounded-[2rem] bg-sky-soft p-8 sm:p-12">
            <h2 className="font-display text-3xl font-bold tracking-tight">What I enjoy working on</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/85">
              AI features inside real apps, built with the Gemini and Groq APIs. TypeScript. And following one feature the whole way, from a React screen through an API to a database row.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-ink/85">
              Outside project work I practise data structures and algorithms. I&apos;ve solved 80+ problems on LeetCode and GeeksforGeeks.
            </p>
            <Link href="/skills/" className="group mt-8 inline-flex items-center gap-1.5 font-medium text-sky-deep">
              <span className="link-draw">See the tech I use</span>
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Goals + links */}
      <section className="mx-auto max-w-7xl px-5 pb-24">
        <Reveal>
          <div className="grid gap-10 rounded-[2.5rem] bg-lav-soft p-8 sm:p-14 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">What I&apos;m looking for</h2>
              <p className="mt-5 max-w-2xl text-xl leading-relaxed">
                A full-time Full Stack or MERN role on a team that reviews code, where I can keep working across frontend and backend and keep learning from people with more experience.
              </p>
            </div>
            <ul className="space-y-3">
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="group flex items-center justify-between rounded-2xl bg-paper/70 px-5 py-4 font-medium transition-colors hover:bg-paper">
                  <span className="inline-flex items-center gap-3">
                    <Linkedin size={20} /> LinkedIn
                  </span>
                  <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer" className="group flex items-center justify-between rounded-2xl bg-paper/70 px-5 py-4 font-medium transition-colors hover:bg-paper">
                  <span className="inline-flex items-center gap-3">
                    <Github size={20} /> GitHub
                  </span>
                  <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="group flex items-center justify-between rounded-2xl bg-paper/70 px-5 py-4 font-medium transition-colors hover:bg-paper">
                  <span className="break-all">{profile.email}</span>
                  <ArrowUpRight size={18} className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            </ul>
          </div>
        </Reveal>
      </section>
      <ContactBand heading="Want to talk about a role or a project?" />
    </>
  );
}
