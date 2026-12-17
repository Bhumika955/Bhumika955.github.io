import type { Metadata } from "next";
import PageHeader from "../../components/PageHeader";
import Timeline from "../../components/Timeline";
import ContactBand from "../../components/ContactBand";
import { experience } from "../../lib/content";

export const metadata: Metadata = {
  title: "Experience",
  description: "Internships at Quest Digiflex, LabelLift and Hackveda Solutions.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader title="Experience" lead="Three internships, 8+ months in total, from a first Next.js app to a full stack product at Quest Digiflex." />
      <section className="mx-auto max-w-7xl px-5 pb-28 pt-6">
        <Timeline jobs={experience} />
      </section>
      <ContactBand />
    </>
  );
}
