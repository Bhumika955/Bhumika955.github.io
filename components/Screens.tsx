import type { ReactNode } from "react";

/* Illustrative UI sketches, drawn with skeleton bars so no fake data is shown.
   Designed at 560 x 330 and scaled by <Scaled>. */

const Bar = ({ w = "100%", h = 7, c = "bg-ink/10" }: { w?: string | number; h?: number; c?: string }) => (
  <div className={`shrink-0 rounded-full ${c}`} style={{ width: w, height: h }} />
);

const Pill = ({ children, c }: { children: ReactNode; c: string }) => (
  <span className={`inline-block whitespace-nowrap rounded-full px-2 py-[4px] text-[9.5px] font-medium leading-none ${c}`}>{children}</span>
);

const Star = ({ on }: { on: boolean }) => (
  <svg viewBox="0 0 20 20" className={`h-[11px] w-[11px] ${on ? "fill-peach" : "fill-ink/10"}`} aria-hidden>
    <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.1 4.7 18l1.1-6L1.4 7.8l6-.8z" />
  </svg>
);

const Ring = ({ pct, color, size = 64 }: { pct: number; color: string; size?: number }) => {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <circle cx="32" cy="32" r={r} fill="none" stroke="#E6DFD2" strokeWidth="7" />
      <circle cx="32" cy="32" r={r} fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" strokeDasharray={`${c * pct} ${c}`} transform="rotate(-90 32 32)" />
    </svg>
  );
};

const Label = ({ children }: { children: ReactNode }) => <p className="mb-1 text-[9.5px] font-semibold text-mute">{children}</p>;

const statusC: Record<string, string> = {
  Approved: "bg-sage-soft text-sage-deep",
  "In review": "bg-peach-soft text-peach-deep",
  Draft: "bg-lav-soft text-lav-deep",
};

/* ------------------------------ RentLESS ------------------------------ */

function RentLess0() {
  const rows: [string, string][] = [
    ["Approved", "bg-sky"],
    ["In review", "bg-rose"],
    ["Approved", "bg-lav"],
    ["Draft", "bg-peach"],
  ];
  return (
    <div className="flex h-full bg-paper">
      <aside className="flex w-[130px] shrink-0 flex-col gap-1 border-r border-line bg-sage-soft/50 p-3">
        <p className="font-display text-[14px] font-bold">RentLESS</p>
        <p className="mb-3 text-[9px] text-mute">Landlord portal</p>
        {["Dashboard", "Listings", "Tenancies", "Documents"].map((t) => (
          <div key={t} className={`rounded-md px-2 py-1.5 text-[11px] ${t === "Listings" ? "bg-paper font-semibold shadow-sm" : "text-mute"}`}>
            {t}
          </div>
        ))}
      </aside>
      <div className="flex-1 p-4">
        <div className="flex items-center justify-between">
          <p className="font-display text-[17px] font-bold">Listings</p>
          <span className="rounded-full bg-ink px-3 py-1.5 text-[10px] text-paper">Add listing</span>
        </div>
        <div className="mt-3 flex gap-1.5">
          {["All", "Approved", "In review", "Draft"].map((t, i) => (
            <Pill key={t} c={i === 0 ? "bg-ink text-paper" : "bg-ink/5 text-mute"}>
              {t}
            </Pill>
          ))}
        </div>
        <div className="mt-3 space-y-2">
          {rows.map(([s, t], i) => (
            <div key={i} className="flex items-center gap-3 rounded-lg border border-line bg-white p-2">
              <div className={`h-9 w-9 rounded-md ${t}`} />
              <div className="flex flex-1 flex-col gap-1.5">
                <Bar w="55%" />
                <Bar w="35%" c="bg-ink/5" />
              </div>
              <Pill c={statusC[s]}>{s}</Pill>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RentLess1() {
  const stages = ["Application", "Review", "Setup", "Agreement", "Tenancy"];
  return (
    <div className="h-full bg-paper p-5">
      <p className="font-display text-[17px] font-bold">Tenancy</p>
      <div className="mt-4 flex items-start">
        {stages.map((s, i) => (
          <div key={s} className="flex flex-1 items-start last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`grid h-6 w-6 place-items-center rounded-full text-[10px] font-semibold ${i < 3 ? "bg-sage text-sage-deep" : i === 3 ? "bg-ink text-paper" : "bg-ink/10 text-mute"
                  }`}
              >
                {i < 3 ? "✓" : i + 1}
              </div>
              <span className={`text-[9px] ${i === 3 ? "font-semibold" : "text-mute"}`}>{s}</span>
            </div>
            {i < stages.length - 1 && <div className={`mx-1.5 mt-3 h-px flex-1 ${i < 3 ? "bg-sage-deep/40" : "bg-ink/15"}`} />}
          </div>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-[1.25fr_1fr] gap-3">
        <div className="rounded-lg border border-line bg-white p-3">
          <p className="text-[10px] font-semibold">Agreement</p>
          <div className="mt-3 space-y-2">
            <Bar w="90%" />
            <Bar w="100%" />
            <Bar w="78%" />
            <Bar w="95%" />
            <Bar w="60%" />
          </div>
          <div className="mt-4 flex items-end justify-between">
            <div className="h-px w-24 bg-ink/30" />
            <Pill c="bg-ink/5 text-mute">PDF</Pill>
          </div>
        </div>
        <div className="space-y-3 rounded-lg bg-lav-soft/70 p-3">
          <p className="text-[10px] font-semibold">Terms</p>
          <div>
            <Label>Duration</Label>
            <div className="rounded-md bg-white px-2 py-2">
              <Bar w="50%" />
            </div>
          </div>
          <div>
            <Label>Rent</Label>
            <div className="rounded-md bg-white px-2 py-2">
              <Bar w="40%" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ InterviewIQ ------------------------------ */

function Iq0() {
  return (
    <div className="grid h-full grid-cols-[220px_1fr] gap-4 bg-paper p-4">
      <div>
        <p className="font-display text-[15px] font-bold">New report</p>
        <div className="mt-3 space-y-3">
          <div>
            <Label>Resume</Label>
            <div className="grid h-14 place-items-center rounded-lg border border-dashed border-ink/25 text-[10px] text-mute">Add your resume</div>
          </div>
          <div>
            <Label>Job description</Label>
            <div className="space-y-1.5 rounded-lg border border-line bg-white p-2">
              <Bar w="95%" />
              <Bar w="80%" />
              <Bar w="88%" />
            </div>
          </div>
          <div>
            <Label>About you</Label>
            <div className="space-y-1.5 rounded-lg border border-line bg-white p-2">
              <Bar w="85%" />
              <Bar w="55%" />
            </div>
          </div>
          <div className="rounded-lg bg-ink py-2 text-center text-[11px] font-medium text-paper">Generate report</div>
        </div>
      </div>
      <div className="rounded-xl bg-rose-soft/70 p-4">
        <p className="text-[11px] font-semibold">Past reports</p>
        <div className="mt-3 space-y-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3 rounded-lg bg-white/80 p-2.5">
              <div className="h-7 w-7 rounded-md bg-rose" />
              <div className="flex flex-1 flex-col gap-1.5">
                <Bar w="60%" />
                <Bar w="30%" c="bg-ink/5" />
              </div>
              <Pill c="bg-ink/5 text-mute">Open</Pill>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Iq1() {
  return (
    <div className="grid h-full grid-cols-[170px_1fr] gap-4 bg-paper p-4">
      <div className="flex flex-col items-center rounded-xl bg-rose-soft/70 p-4">
        <div className="relative">
          <Ring pct={0.72} color="#8F4650" size={84} />
        </div>
        <p className="mt-2 text-[10px] font-semibold">Match score</p>
        <div className="mt-4 flex w-full flex-col gap-1.5">
          {["Technical questions", "Behavioural questions", "Skill gaps", "Preparation plan"].map((t, i) => (
            <div key={t} className={`rounded-md px-2 py-1.5 text-[9.5px] ${i === 0 ? "bg-white font-semibold" : "text-mute"}`}>
              {t}
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between">
          <p className="font-display text-[15px] font-bold">Technical questions</p>
          <span className="rounded-full bg-ink px-3 py-1.5 text-[10px] text-paper">Download PDF</span>
        </div>
        <div className="mt-3 space-y-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-lg border border-line bg-white p-3">
              <Bar w="80%" h={8} c="bg-ink/20" />
              <div className="mt-2 space-y-1.5">
                <Bar w="95%" />
                <Bar w="60%" />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-1.5">
          <Pill c="bg-sage-soft text-sage-deep">Strong match</Pill>
          <Pill c="bg-peach-soft text-peach-deep">Gap to close</Pill>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ TalentAI-Nexus ------------------------------ */

function Tn0() {
  return (
    <div className="grid h-full grid-cols-[1.15fr_1fr] gap-4 bg-paper p-4">
      <div className="rounded-xl border border-line bg-white p-3">
        <p className="text-[11px] font-semibold">Job post check</p>
        <div className="mt-2 space-y-1.5 rounded-lg bg-ivory p-2.5">
          <Bar w="92%" />
          <Bar w="80%" />
          <Bar w="86%" />
          <Bar w="50%" />
        </div>
        <div className="mt-3 rounded-lg bg-ink py-2 text-center text-[10.5px] font-medium text-paper">Check this post</div>
      </div>
      <div className="rounded-xl bg-lav-soft/70 p-3">
        <p className="text-[11px] font-semibold">Legitimacy score</p>
        <div className="mt-1 flex justify-center">
          <svg viewBox="0 0 120 70" className="w-[120px]" aria-hidden>
            <path d="M10 62 A50 50 0 0 1 110 62" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" />
            <path d="M10 62 A50 50 0 0 1 90 21" fill="none" stroke="#5E5393" strokeWidth="10" strokeLinecap="round" />
          </svg>
        </div>
        <Label>Red flags</Label>
        <div className="flex flex-wrap gap-1">
          <Pill c="bg-rose-soft text-rose-deep">Flag</Pill>
          <Pill c="bg-rose-soft text-rose-deep">Flag</Pill>
        </div>
        <div className="mt-2">
          <Label>Green flags</Label>
        </div>
        <div className="flex flex-wrap gap-1">
          <Pill c="bg-sage-soft text-sage-deep">Flag</Pill>
          <Pill c="bg-sage-soft text-sage-deep">Flag</Pill>
          <Pill c="bg-sage-soft text-sage-deep">Flag</Pill>
        </div>
      </div>
    </div>
  );
}

function Tn1() {
  return (
    <div className="h-full bg-paper p-4">
      <div className="flex items-center justify-between">
        <p className="font-display text-[16px] font-bold">Mock interview</p>
        <Pill c="bg-lav-soft text-lav-deep">Company-specific</Pill>
      </div>
      <div className="mt-3 rounded-lg border border-line bg-white p-3">
        <Label>Question</Label>
        <Bar w="85%" h={8} c="bg-ink/20" />
        <div className="mt-1.5">
          <Bar w="50%" />
        </div>
      </div>
      <div className="mt-2 rounded-lg border border-line bg-white p-3">
        <Label>Your answer</Label>
        <div className="space-y-1.5">
          <Bar w="95%" />
          <Bar w="88%" />
          <Bar w="40%" />
        </div>
      </div>
      <div className="mt-3 grid grid-cols-[1fr_1fr_90px] gap-2">
        <div className="rounded-lg bg-peach-soft/80 p-3">
          <p className="text-[10px] font-semibold">Feedback</p>
          <div className="mt-2 space-y-1.5">
            <Bar w="90%" />
            <Bar w="60%" />
          </div>
        </div>
        <div className="rounded-lg bg-sage-soft/80 p-3">
          <p className="text-[10px] font-semibold">Ideal answer</p>
          <div className="mt-2 space-y-1.5">
            <Bar w="90%" />
            <Bar w="70%" />
          </div>
        </div>
        <div className="flex flex-col items-center justify-center rounded-lg bg-lav-soft/80 p-2">
          <Ring pct={0.66} color="#5E5393" size={46} />
          <p className="mt-1 text-[9.5px] font-semibold">Score</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Others ------------------------------ */

function Spend() {
  return (
    <div className="grid h-full grid-cols-[1.25fr_1fr] gap-4 bg-paper p-4">
      <div>
        <p className="font-display text-[15px] font-bold">Your AI tools</p>
        <div className="mt-3 space-y-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-2 rounded-lg border border-line bg-white p-2.5">
              <div className="h-6 w-6 rounded-md bg-sky" />
              <Bar w="34%" />
              <div className="ml-auto flex items-center gap-1.5">
                <Pill c="bg-ink/5 text-mute">Plan</Pill>
                <div className="h-5 w-12 rounded-md border border-line" />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 w-28 rounded-lg bg-ink py-2 text-center text-[10.5px] font-medium text-paper">Run audit</div>
      </div>
      <div className="rounded-xl bg-sky-soft p-4">
        <p className="text-[11px] font-semibold">Audit summary</p>
        <div className="mt-3 space-y-2">
          <Bar w="95%" />
          <Bar w="88%" />
          <Bar w="92%" />
          <Bar w="55%" />
        </div>
        <div className="mt-4">
          <Pill c="bg-white text-sky-deep">Recommendation</Pill>
        </div>
      </div>
    </div>
  );
}

function Label0() {
  return (
    <div className="flex h-full bg-paper">
      <aside className="flex w-[120px] shrink-0 flex-col gap-1 border-r border-line bg-lav-soft/60 p-3">
        <p className="font-display text-[14px] font-bold">LabelLift</p>
        <p className="mb-3 text-[9px] text-mute">Dashboard</p>
        {["Overview", "Releases", "Wallet", "Transactions"].map((t) => (
          <div key={t} className={`rounded-md px-2 py-1.5 text-[11px] ${t === "Wallet" ? "bg-paper font-semibold shadow-sm" : "text-mute"}`}>
            {t}
          </div>
        ))}
      </aside>
      <div className="flex-1 p-4">
        <div className="grid grid-cols-[1fr_1.2fr] gap-3">
          <div className="rounded-xl bg-ink p-3.5 text-paper">
            <p className="text-[9.5px] opacity-70">Wallet</p>
            <div className="mt-2 h-3 w-20 rounded-full bg-paper/30" />
            <div className="mt-4 inline-block rounded-md bg-lav px-2.5 py-1 text-[10px] font-semibold text-ink">Withdraw</div>
          </div>
          <div className="rounded-xl bg-lav-soft p-3.5">
            <p className="text-[9.5px] font-semibold text-mute">Activity</p>
            <div className="mt-2 flex h-14 items-end gap-1.5">
              {[35, 60, 45, 80, 55, 70].map((h, i) => (
                <div key={i} className="flex-1 rounded-t-md bg-lav-deep/45" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
        <p className="mb-1.5 mt-3.5 text-[10.5px] font-semibold">Transactions</p>
        <div className="space-y-1.5">
          {["bg-sky", "bg-rose", "bg-sage"].map((t, i) => (
            <div key={i} className="flex items-center gap-2.5 rounded-lg border border-line bg-white p-2">
              <div className={`h-5 w-5 rounded-md ${t}`} />
              <Bar w="38%" />
              <div className="ml-auto flex items-center gap-2">
                <Bar w={34} c="bg-ink/20" />
                <Pill c="bg-ink/5 text-mute">Status</Pill>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
function Stores() {
  return (
    <div className="h-full bg-paper p-4">
      <div className="flex gap-1.5">
        {["Admin", "Store Owner", "User"].map((t, i) => (
          <Pill key={t} c={i === 1 ? "bg-ink text-paper" : "bg-ink/5 text-mute"}>
            {t}
          </Pill>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-[1.3fr_1fr] gap-3">
        <div className="space-y-2">
          {[4, 5, 3].map((n, i) => (
            <div key={i} className="flex items-center gap-3 rounded-lg border border-line bg-white p-2.5">
              <div className="h-9 w-9 rounded-md bg-peach" />
              <div className="flex flex-1 flex-col gap-1.5">
                <Bar w="60%" />
                <div className="flex gap-0.5">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} on={s < n} />
                  ))}
                </div>
              </div>
              <Pill c="bg-ink/5 text-mute">Rate</Pill>
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-peach-soft/80 p-3">
          <p className="text-[10.5px] font-semibold">Analytics</p>
          <div className="mt-3 flex h-24 items-end gap-2">
            {[40, 70, 55, 90, 65].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-md bg-peach-deep/50" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Shop() {
  return (
    <div className="h-full bg-paper">
      <div className="flex items-center gap-3 bg-ink px-4 py-2.5">
        <span className="font-display text-[13px] font-bold text-paper">shop</span>
        <div className="h-6 flex-1 rounded-md bg-paper/90" />
        <span className="rounded-md bg-peach px-2 py-1 text-[10px] font-semibold text-ink">Cart</span>
      </div>
      <div className="flex gap-3 border-b border-line px-4 py-2">
        {["All", "Deals", "Home", "Books", "Tech"].map((t) => (
          <span key={t} className="text-[10px] text-mute">
            {t}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-3 p-4">
        {["bg-rose", "bg-sky", "bg-sage", "bg-lav", "bg-peach", "bg-rose", "bg-sky", "bg-sage"].map((t, i) => (
          <div key={i} className="rounded-lg border border-line bg-white p-2">
            <div className={`h-14 rounded-md ${t}`} />
            <div className="mt-2 space-y-1.5">
              <Bar w="80%" />
              <Bar w="35%" c="bg-ink/20" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Chain() {
  const Node = ({ t, c }: { t: string; c: string }) => (
    <div className={`grid h-[74px] w-[120px] place-items-center rounded-xl text-center text-[11px] font-semibold ${c}`}>{t}</div>
  );
  const Arrow = () => (
    <svg width="46" height="16" viewBox="0 0 46 16" aria-hidden>
      <path d="M0 8h40M34 2l7 6-7 6" fill="none" stroke="#2A2931" strokeOpacity=".4" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 bg-paper p-6">
      <div className="flex items-center gap-2">
        <Node t="Homeowner" c="bg-sky-soft text-sky-deep" />
        <Arrow />
        <Node t="Soroban contract on Stellar" c="bg-ink text-paper" />
        <Arrow />
        <Node t="Renovation professional" c="bg-peach-soft text-peach-deep" />
      </div>
      <div className="flex gap-2">
        {["List service", "Find service", "Manage service"].map((t) => (
          <Pill key={t} c="bg-ink/5 text-mute">
            {t}
          </Pill>
        ))}
      </div>
    </div>
  );
}

export default function Screen({ slug, view = 0 }: { slug: string; view?: number }) {
  switch (slug) {
    case "rentless":
      return view === 1 ? <RentLess1 /> : <RentLess0 />;
    case "interviewiq":
      return view === 1 ? <Iq1 /> : <Iq0 />;
    case "talentai-nexus":
      return view === 1 ? <Tn1 /> : <Tn0 />;
    case "ai-spend-audit":
      return <Spend />;
    case "labellift":
      return <Label0 />;
    case "store-rating-app":
      return <Stores />;
    case "amazon-clone":
      return <Shop />;
    default:
      return <Chain />;
  }
}
