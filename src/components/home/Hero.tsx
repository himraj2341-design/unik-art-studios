"use client";

import { motion, useScroll, useTransform, type MotionStyle } from "framer-motion";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { Enter, HeadlineLines } from "@/components/ui/Motion";

/** Full-screen film that shrinks into a framed print as the page scrolls. --p runs from 0 (full) to 1 (framed). */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useTransform(scrollYProgress, [0, 0.75], [0, 1]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.28], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.3], [0, -90]);
  const textVisibility = useTransform(scrollYProgress, (v) => (v > 0.28 ? "hidden" : "visible"));
  const wordOpacity = useTransform(scrollYProgress, [0.4, 0.75], [0, 1]);
  const fromLeft = useTransform(scrollYProgress, [0.35, 0.9], ["-45%", "0%"]);
  const fromRight = useTransform(scrollYProgress, [0.35, 0.9], ["45%", "0%"]);
  const words = "font-display text-[clamp(2.75rem,4.5vw,5.5rem)] leading-none whitespace-nowrap";

  return (
    <section ref={ref} className="relative h-[230svh] bg-night motion-reduce:h-svh">
      <motion.div
        style={{ "--p": p } as MotionStyle}
        className="sticky top-0 grid h-svh place-items-center overflow-hidden [--fh:min(58svh,540px)] [--fw:min(74vw,400px)] lg:[--fw:min(28vw,440px)] motion-reduce:[--p:0]!"
      >
        <motion.p
          style={{ opacity: wordOpacity, x: fromLeft }}
          className={`absolute top-[12%] left-[6%] motion-reduce:hidden lg:top-[34%] lg:left-[5%] ${words}`}
        >
          Real moments,
        </motion.p>
        <motion.p
          style={{ opacity: wordOpacity, x: fromRight }}
          className={`absolute right-[6%] bottom-[8%] text-silver italic motion-reduce:hidden lg:right-[4%] lg:bottom-[30%] ${words}`}
        >
          beautifully kept.
        </motion.p>
        <div className="relative flex h-[calc(100%+(var(--fh)-100%)*var(--p))] w-[calc(100%+(var(--fw)-100%)*var(--p))] rotate-[calc(-4deg*var(--p))] flex-col overflow-hidden bg-tint p-[calc(20px*var(--p))] pb-0 shadow-lift">
          <div className="relative min-h-0 flex-1 overflow-hidden bg-night">
            <LoopVideo src="/videos/previews/hero.mp4" tall="/videos/previews/hero-tall.mp4" poster="/videos/previews/hero.jpg" play="view" control="right-4 bottom-4 sm:right-8 sm:bottom-8" />
            <div className="absolute inset-0 bg-linear-to-t from-night/85 via-night/35 to-night/50 opacity-[calc(1-var(--p))]" />
          </div>
          <p
            aria-hidden="true"
            className="grid h-[calc(76px*var(--p))] shrink-0 place-items-center overflow-hidden font-display text-2xl whitespace-nowrap text-silver italic opacity-(--p)"
          >
            Forever begins here
          </p>
        </div>
        <motion.div
          style={{ opacity: textOpacity, y: textY, visibility: textVisibility }}
          className="pointer-events-none absolute inset-0 flex items-end text-white motion-reduce:visible! motion-reduce:opacity-100!"
        >
          <div className="shell pb-14 lg:pb-18">
            <Enter>
              <p className="eyebrow text-silver">Weddings · Pre-wedding · Baby showers</p>
            </Enter>
            <h1 className="mt-5 text-[clamp(2.875rem,7vw,6.75rem)] leading-[0.98]">
              <HeadlineLines
                lines={[
                  "Every moment has a story.",
                  <em key="line" className="text-silver">
                    Let us capture yours.
                  </em>,
                ]}
              />
            </h1>
            <Enter delay={0.5} className="pointer-events-auto mt-8 flex w-fit flex-wrap items-center gap-4">
              <ButtonLink href="/photography" variant="solid">Explore our work</ButtonLink>
              <ButtonLink href="/contact" variant="outline">Book your event</ButtonLink>
            </Enter>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
