import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "../../components/PageHeader";
import ProjectsExplorer from "../../components/ProjectsExplorer";
import ContactBand from "../../components/ContactBand";
import { Reveal } from "../../components/Motion";
import { projects, smallBuilds } from "../../lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "RentLESS, InterviewIQ, TalentAI-Nexus and more: case studies of the projects Bhumika Banke has built.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Projects"
        lead={`${projects.length} projects: Two from my internships, the rest from my GitHub. Open any of them for the problem, what I built and how.`}
      />
      <section className="mx-auto max-w-7xl px-5 pb-28">
        <ProjectsExplorer />
        <p className="mt-14 max-w-xl text-sm text-mute">
          The visuals are illustrative sketches of each interface, drawn for this site. They are not screenshots.
        </p>

        <Reveal>
          <h2 className="mt-24 font-display text-3xl font-bold tracking-tight">Smaller builds</h2>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {smallBuilds.map((s) => (
              <li key={s.title}>
                <a href={s.href} target="_blank" rel="noreferrer" className="group grid items-center gap-1 py-6 transition-colors hover:bg-lav-soft/50 md:grid-cols-[1fr_1.4fr_auto] md:gap-8 md:px-4">
                  <span className="font-display text-2xl font-bold tracking-tight">{s.title}</span>
                  <span className="text-mute">{s.note}</span>
                  <ArrowUpRight className="hidden transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:block" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
      <ContactBand />
    </>
  );
}
