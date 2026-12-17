import Link from "next/link";
import { Github, Linkedin } from "./Icons";
import { profile } from "../lib/content";

const nav = [
  { href: "/about/", label: "About" },
  { href: "/projects/", label: "Projects" },
  { href: "/experience/", label: "Experience" },
  { href: "/skills/", label: "Skills" },
  { href: "/contact/", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-bold tracking-tight">Bhumika Banke</p>
          <p className="mt-2 max-w-xs text-mute">MERN / Full Stack developer in Indore, India.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="link-draw text-mute hover:text-ink">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <ul className="space-y-3">
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 text-mute hover:text-ink">
                <Linkedin size={18} /> LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 text-mute hover:text-ink">
                <Github size={18} /> GitHub
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="link-draw text-mute hover:text-ink">
                {profile.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto max-w-7xl px-5 pb-10 text-sm text-mute">
        © {new Date().getFullYear()} Bhumika Banke. Built with Next.js, Tailwind CSS and Framer Motion.
      </p>
    </footer>
  );
}
