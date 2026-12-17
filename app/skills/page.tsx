import type { Metadata } from "next";
import PageHeader from "../../components/PageHeader";
import SkillsExplorer from "../../components/SkillsExplorer";
import ContactBand from "../../components/ContactBand";

export const metadata: Metadata = {
  title: "Skills",
  description: "The technologies Bhumika Banke works with, and the projects where each one was used.",
};

export default function SkillsPage() {
  return (
    <>
      <PageHeader title="Skills" lead="No percentage bars. This is what I use, and where I have actually used it." />
      <section className="mx-auto max-w-7xl px-5 pb-28">
        <SkillsExplorer />
      </section>
      <ContactBand />
    </>
  );
}
