"use client";
import { MotionConfig, motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Fade and rise when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Image reveal: the frame opens from the bottom like a curtain. */
export function ClipReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(14% 0 0 0 round 40px)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0 0 0 round 40px)", opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Word-by-word headline reveal. */
export function SplitText({
  text,
  className = "",
  delay = 0,
  inView = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  inView?: boolean;
}) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.2em] align-bottom -mb-[0.2em]" aria-hidden>
          <motion.span
            className="inline-block"
            initial={{ y: "115%" }}
            {...(inView ? { whileInView: { y: 0 }, viewport: { once: true, margin: "-40px" } } : { animate: { y: 0 } })}
            transition={{ duration: 0.85, delay: delay + i * 0.07, ease }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}
