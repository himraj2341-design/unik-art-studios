"use client";

import { motion, MotionConfig, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;

/** One timing for the whole site. Movement is switched off for visitors who ask for reduced motion. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.8, ease }}>
      {children}
    </MotionConfig>
  );
}

/** Fades and lifts its content into view once. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Uncovers a photo from the bottom up. */
export function ImageReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.15 }}
    >
      <motion.div
        data-reveal
        className="h-full motion-reduce:[clip-path:none]!"
        variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)" }, shown: { clipPath: "inset(0% 0% 0% 0%)" } }}
        transition={{ duration: 1.1, ease, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Drifts its content slightly slower than the page. Needs a clipped parent. */
export function Parallax({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y, scale: 1.12 }} className="h-full motion-reduce:transform-none!">
        {children}
      </motion.div>
    </div>
  );
}

/** Headline lines that rise from behind a mask, one after another, on page load. */
export function HeadlineLines({ lines, delay = 0.1 }: { lines: ReactNode[]; delay?: number }) {
  return lines.map((line, i) => (
    <span key={i} className="-mx-3 -mb-[0.2em] block overflow-hidden px-3 pb-[0.2em]">
      <motion.span
        data-reveal
        className="block"
        initial={{ y: "115%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease, delay: delay + i * 0.12 }}
      >
        {line}
      </motion.span>
    </span>
  ));
}

/** Fades content in on page load. */
export function Enter({
  children,
  delay = 0,
  className,
  rotate = 0,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Final tilt in degrees; the content settles into it. */
  rotate?: number;
}) {
  return (
    <motion.div
      data-reveal
      className={className}
      style={{ rotate }}
      initial={{ opacity: 0, y: 24, rotate: rotate * 2.2 }}
      animate={{ opacity: 1, y: 0, rotate }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  );
}
