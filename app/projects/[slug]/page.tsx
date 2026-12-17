import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Github } from "../../../components/Icons";
import Frame from "../../../components/Frame";
import ContactBand from "../../../components/ContactBand";
import { ClipReveal, Reveal, SplitText } from "../../../components/Motion";
import { projects, type Project } from "../../../lib/content";
import { tints } from "../../../lib/tints";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p ? `${p.title}: case study` : "Project", description: p?.tagline };
}

const captions: Record<string, string> = {
  rentless: "The five-stage tenancy view, at the agreement step.",
  interviewiq: "A generated interview report.",
  "talentai-nexus": "A mock interview answer with feedback, ideal answer and score.",
};

function Links({ p }: { p: Project }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {p.live && (
        <a href={p.live} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-medium text-paper transition-transform hover:-translate-y-0.5">
          Live demo <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      )}
      {p.github && (
        <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3.5 font-medium transition-colors hover:border-ink hover:bg-paper/70">
          <Github size={18} /> View code
        </a>
      )}
      {!p.live && !p.github && <p className="rounded-full bg-paper/70 px-5 py-3 text-sm text-mute">Company codebase, no public link</p>}
    </div>
  );
}

function Intro({ p, h1Class }: { p: Project; h1Class: string }) {
  return (
    <>
      <Link href="/projects/" className="inline-flex items-center gap-2 text-mute transition-colors hover:text-ink">
        <ArrowLeft size={17} /> All projects
      </Link>
      <div className="mt-6 flex flex-wrap gap-2">
        {p.kinds.map((k) => (
          <span key={k} className={`rounded-full px-3 py-1 text-xs font-medium ${tints[p.tint].soft} ${tints[p.tint].deep}`}>
            {k}
          </span>
        ))}
        {p.status && <span className="rounded-full bg-ink/5 px-3 py-1 text-xs font-medium">{p.status}</span>}
      </div>
      <h1 className={`mt-5 font-display font-extrabold tracking-[-0.04em] ${h1Class}`}>
        <SplitText text={p.title} />
      </h1>
      <p className="mt-6 max-w-lg text-xl leading-relaxed text-mute">{p.tagline}</p>
    </>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const p = projects[i];
  const t = tints[p.tint];
  const next = projects[(i + 1) % projects.length];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const showcase = p.views > 1;

  return (
    <>
      {/* Hero: three different compositions */}
      {p.layout === "split" && (
        <header className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-24 pt-36 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Intro p={p} h1Class="text-[clamp(2.8rem,6vw,5rem)] leading-[0.95]" />
            <Links p={p} />
          </div>
          <div className="lg:col-span-7">
            <ClipReveal className={`rounded-[2.5rem] p-5 sm:p-10 ${t.soft}`}>
              <Frame slug={p.slug} view={0} screenshot={p.screenshots?.[0]} />
            </ClipReveal>
          </div>
        </header>
      )}

      {p.layout === "stack" && (
        <header className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-24 pt-36 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <ClipReveal className={`-rotate-1 rounded-[2.5rem] p-5 sm:p-10 ${t.soft}`}>
              <Frame slug={p.slug} view={0} screenshot={p.screenshots?.[0]} />
            </ClipReveal>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5">
            <Intro p={p} h1Class="text-[clamp(2.8rem,6vw,5rem)] leading-[0.95]" />
            <Links p={p} />
          </div>
        </header>
      )}

      {p.layout === "wide" && (
        <>
          <header className="mx-auto max-w-7xl px-5 pt-36">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <Intro p={p} h1Class="text-[clamp(3.4rem,9.5vw,8rem)] leading-[0.88]" />
              </div>
              <div className="lg:col-span-4">
                <Links p={p} />
              </div>
            </div>
          </header>
          <section className={`mt-14 ${t.soft}`}>
            <div className="mx-auto max-w-5xl px-5 py-14 sm:py-20">
              <ClipReveal>
                <Frame slug={p.slug} view={0} screenshot={p.screenshots?.[0]} />
              </ClipReveal>
            </div>
          </section>
        </>
      )}

      {/* Overview and facts */}
      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-24 lg:grid-cols-12">
        <Reveal className="lg:col-span-8">
          <p className="font-display text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-snug tracking-tight">{p.overview}</p>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-4">
          <dl className="space-y-6 lg:sticky lg:top-28">
            <div>
              <dt className="text-sm text-mute">Context</dt>
              <dd className="mt-1 font-medium">{p.role}</dd>
            </div>
            {p.period && (
              <div>
                <dt className="text-sm text-mute">Period</dt>
                <dd className="mt-1 font-medium">{p.period}</dd>
              </div>
            )}
            <div>
              <dt className="text-sm text-mute">Built with</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span key={s} className={`rounded-full px-3 py-1 text-xs font-medium ${t.soft} ${t.deep}`}>
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </Reveal>
      </section>

      {/* Problem and solution: two compositions */}
      {p.body === "side" ? (
        <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-24 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-[2rem] border border-line bg-paper p-8 sm:p-12">
              <h2 className="font-display text-2xl font-bold tracking-tight">The problem</h2>
              <p className="mt-5 text-lg leading-relaxed text-ink/85">{p.problem}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className={`h-full rounded-[2rem] p-8 sm:p-12 ${t.soft}`}>
              <h2 className="font-display text-2xl font-bold tracking-tight">The solution</h2>
              <p className="mt-5 text-lg leading-relaxed">{p.solution}</p>
            </div>
          </Reveal>
        </section>
      ) : (
        <section className="mx-auto max-w-5xl space-y-16 px-5 pb-24">
          <Reveal>
            <h2 className="text-sm font-medium text-mute">The problem</h2>
            <p className="mt-3 font-display text-2xl font-semibold leading-snug tracking-tight text-mute sm:text-3xl">{p.problem}</p>
          </Reveal>
          <Reveal className="md:ml-24">
            <h2 className={`text-sm font-medium ${t.deep}`}>The solution</h2>
            <p className="mt-3 font-display text-2xl font-bold leading-snug tracking-tight sm:text-3xl">{p.solution}</p>
          </Reveal>
        </section>
      )}

      {/* Contribution and features */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <Reveal>
          <h2 className="font-display text-3xl font-bold tracking-tight">My contribution</h2>
          <ul className="mt-8 space-y-4">
            {p.contribution.map((c) => (
              <li key={c} className="flex gap-3 text-lg leading-relaxed text-ink/85">
                <span className={`mt-3 h-1.5 w-1.5 shrink-0 rounded-full ${t.dot}`} />
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <div className={`rounded-[2rem] p-8 sm:p-10 ${t.soft}`}>
            <h2 className="font-display text-2xl font-bold tracking-tight">Key features</h2>
            <ul className="mt-6 space-y-3">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3 leading-relaxed">
                  <span className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${t.dot}`} />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Second view */}
      {showcase && (
        <section className={`${t.soft} py-20`}>
          <div className="mx-auto max-w-5xl px-5">
            <ClipReveal>
              <Frame slug={p.slug} view={1} screenshot={p.screenshots?.[1]} />
            </ClipReveal>
            <p className="mt-5 text-center text-sm text-mute">{captions[p.slug]}</p>
          </div>
        </section>
      )}

      {/* Development details and highlights */}
      {(p.build.length > 0 || p.highlights.length > 0) && (
        <section className={`mx-auto grid max-w-7xl gap-14 px-5 py-24 ${p.highlights.length > 0 ? "lg:grid-cols-2 lg:gap-20" : "max-w-4xl"}`}>
          <Reveal>
            <h2 className="font-display text-2xl font-bold tracking-tight">Development details</h2>
            <ul className="mt-6 space-y-3">
              {p.build.map((b) => (
                <li key={b} className="flex gap-3 text-lg leading-relaxed text-ink/85">
                  <span className={`mt-3 h-1.5 w-1.5 shrink-0 rounded-full ${t.dot}`} />
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
          {p.highlights.length > 0 && (
            <Reveal delay={0.1}>
              <h2 className="font-display text-2xl font-bold tracking-tight">Implementation highlights</h2>
              <ul className="mt-6 space-y-3">
                {p.highlights.map((b) => (
                  <li key={b} className="flex gap-3 text-lg leading-relaxed text-ink/85">
                    <span className={`mt-3 h-1.5 w-1.5 shrink-0 rounded-full ${t.dot}`} />
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </section>
      )}

      {p.note && <p className="mx-auto max-w-7xl px-5 pb-16 text-sm text-mute">{p.note}</p>}

      {/* Previous / next */}
      <nav aria-label="More projects" className="mx-auto grid max-w-7xl gap-5 px-5 pb-24 md:grid-cols-2">
        {[
          { to: prev, label: "Previous project", Icon: ArrowLeft },
          { to: next, label: "Next project", Icon: ArrowRight },
        ].map(({ to, label, Icon }) => (
          <Link key={label} href={`/projects/${to.slug}/`} className={`group flex items-center justify-between gap-4 rounded-[2rem] p-8 transition-transform duration-300 hover:-translate-y-1 sm:p-10 ${tints[to.tint].soft}`}>
            <span>
              <span className="text-sm text-mute">{label}</span>
              <span className="mt-1 block font-display text-3xl font-bold leading-tight tracking-tight">{to.title}</span>
            </span>
            <Icon className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" size={28} />
          </Link>
        ))}
      </nav>

      <ContactBand />
    </>
  );
}
