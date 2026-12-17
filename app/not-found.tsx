import Link from "next/link";
import PageHeader from "../components/PageHeader";

export default function NotFound() {
  return (
    <div className="pb-32">
      <PageHeader title="Not found" lead="That page doesn't exist. Maybe the link is old, or the project was renamed." />
      <div className="mx-auto max-w-7xl px-5">
        <Link href="/" className="inline-block rounded-full bg-ink px-7 py-4 font-medium text-paper">
          Back to home
        </Link>
      </div>
    </div>
  );
}
