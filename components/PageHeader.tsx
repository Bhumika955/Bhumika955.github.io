import { SplitText } from "./Motion";

export default function PageHeader({ title, lead, children }: { title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <header className="mx-auto max-w-7xl px-5 pb-14 pt-40">
      <h1 className="font-display text-[clamp(3.4rem,10vw,8rem)] font-extrabold leading-[0.9] tracking-[-0.045em]">
        <SplitText text={title} />
      </h1>
      {lead && <p className="mt-8 max-w-2xl text-xl leading-relaxed text-mute">{lead}</p>}
      {children}
    </header>
  );
}
