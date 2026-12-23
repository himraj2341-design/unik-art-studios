"use client";

import { motion, useScroll, type MotionStyle } from "framer-motion";
import { useRef, type ReactNode } from "react";

/** Opens from a small window to the full width of the screen as it scrolls up. */
export function GrowingFilm({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "center center"] });
  return (
    <motion.div
      ref={ref}
      style={{ "--p": scrollYProgress } as MotionStyle}
      className="[clip-path:inset(calc(16%*(1-var(--p)))_calc(24%*(1-var(--p))))] motion-reduce:[clip-path:none]"
    >
      {children}
    </motion.div>
  );
}
