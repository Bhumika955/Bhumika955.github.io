import type { Metadata } from "next";
import { ArrowUpRight, Download } from "lucide-react";
import { Github, Linkedin } from "../../components/Icons";
import PageHeader from "../../components/PageHeader";
import CopyEmail from "../../components/CopyEmail";
import { Reveal } from "../../components/Motion";
import { profile } from "../../lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Bhumika Banke by email, LinkedIn or GitHub.",
};

const rows = [
  { Icon: Linkedin, label: "LinkedIn", value: "Bhumika Banke", href: profile.linkedin, hover: "hover:bg-sky-soft/70" },
  { Icon: Github, label: "GitHub", value: "Bhumika955", href: profile.github, hover: "hover:bg-peach-soft/70" },
  { Icon: ArrowUpRight, label: "Portfolio", value: "bhumika955.github.io", href: profile.portfolio, hover: "hover:bg-sage-soft/70" },
  { Icon: Download, label: "Resume", value: "Download the PDF", href: profile.resume, hover: "hover:bg-lav-soft/70" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Say hello" />
      <section className="mx-auto grid max-w-7xl gap-14 px-5 pb-28 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-mute">Email is the quickest way to reach me</p>
          <a
            href={`mailto:${profile.email}`}
            className="link-draw mt-3 block break-all font-display text-[clamp(1.7rem,4.4vw,3.6rem)] font-extrabold leading-tight tracking-tight"
          >
            {profile.email}
          </a>
          <div className="mt-6">
            <CopyEmail email={profile.email} />
          </div>

          <ul className="mt-16 divide-y divide-line border-y border-line">
            {rows.map(({ Icon, label, value, href, hover }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className={`group flex items-center justify-between gap-4 px-2 py-6 transition-colors sm:px-5 ${hover}`}>
                  <span className="flex items-center gap-5">
                    <span className="grid h-12 w-12 place-items-center rounded-full border border-ink/15">
                      <Icon size={20} />
                    </span>
                    <span>
                      <span className="block text-sm text-mute">{label}</span>
                      <span className="block font-display text-xl font-bold tracking-tight">{value}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:col-span-5">
          <Reveal>
            <div className="rounded-[2.5rem] bg-peach-soft p-8 sm:p-12 lg:sticky lg:top-28">
              <h2 className="font-display text-3xl font-bold leading-tight tracking-tight">I&apos;m looking for a full-time role.</h2>
              <p className="mt-5 text-lg leading-relaxed">
                Full Stack or MERN developer roles are what I&apos;m after. If you&apos;re hiring, or you want to talk about one of the projects here, write to me.
              </p>
              <p className="mt-8 border-t border-peach-deep/25 pt-6 text-peach-deep">Based in {profile.location}.</p>
            </div>
          </Reveal>
        </aside>
      </section>
    </>
  );
}
