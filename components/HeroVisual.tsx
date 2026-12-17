"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Frame from "./Frame";

const labels = [
  { t: "React", cls: "-right-2 top-[18%]", dot: "bg-sky-deep", delay: "0s" },
  { t: "Node.js", cls: "-left-3 bottom-[26%]", dot: "bg-sage-deep", delay: "1.2s" },
  { t: "MongoDB", cls: "right-[6%] -bottom-3", dot: "bg-peach-deep", delay: "2.1s" },
];

export default function HeroVisual() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 110, damping: 16 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 110, damping: 16 });

  return (
    <div
      className="relative mx-auto w-full max-w-[600px] pb-8 pt-10 [perspective:1100px]"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div style={{ rotateX, rotateY }} className="relative [transform-style:preserve-3d]">
        <motion.div
          initial={{ opacity: 0, x: -30, rotate: -8 }}
          animate={{ opacity: 1, x: 0, rotate: -4 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -left-4 -top-6 w-[70%] rounded-[1.75rem] bg-rose-soft p-3 sm:-left-8"
        >
          <Frame slug="interviewiq" view={1} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative ml-auto mt-24 w-[88%] rounded-[1.75rem] bg-sage-soft p-3 sm:mt-28"
        >
          <Frame slug="rentless" view={0} />
        </motion.div>

        {labels.map((l) => (
          <span
            key={l.t}
            style={{ animationDelay: l.delay }}
            className={`absolute ${l.cls} animate-bob inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-2 text-xs font-medium shadow-soft`}
          >
            <i className={`h-2 w-2 rounded-full ${l.dot}`} />
            {l.t}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
