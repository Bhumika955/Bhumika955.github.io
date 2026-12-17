"use client";
import { useEffect, useRef, useState } from "react";

// Renders children at a fixed design size and scales them to the container width,
// so the same UI sketch looks right in a small card and a large case-study frame.
export default function Scaled({ w = 560, h = 330, children }: { w?: number; h?: number; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setS(el.clientWidth / w);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);

  return (
    <div ref={ref} className="relative w-full overflow-hidden" style={{ aspectRatio: `${w} / ${h}` }}>
      <div className="absolute left-0 top-0" style={{ width: w, height: h, transform: `scale(${s})`, transformOrigin: "top left", opacity: s ? 1 : 0 }}>
        {children}
      </div>
    </div>
  );
}
