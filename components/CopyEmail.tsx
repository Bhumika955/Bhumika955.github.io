"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2200);
  }

  return (
    <button
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-3 font-medium transition-colors hover:border-ink hover:bg-paper/70"
      aria-live="polite"
    >
      {state === "copied" ? <Check size={17} /> : <Copy size={17} />}
      {state === "copied" ? "Copied" : state === "failed" ? "Copy failed, select the email above" : "Copy email"}
    </button>
  );
}
