"use client";

import { motion, MotionConfig, useScroll, useTransform, type MotionValue } from "framer-motion";
import Lenis from "lenis";
import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;

/** One timing for the whole site. Movement is switched off for visitors who ask for reduced motion. */
export function MotionProvider({ children }: { children: ReactNode }) {
  const started = useIntro();
  useSmoothScroll();
  return (
    <Started value={started}>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.8, ease }}>
        {children}
      </MotionConfig>
    </Started>
  );
}

/** False while the intro still covers the page, so first-screen animations can wait for it. */
const Started = createContext(false);
export const useStarted = () => useContext(Started);

/** When the intro opens, in ms. Matches the timings in globals.css. */
const OPENS_AT = 2600;

function useIntro() {
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const zoom = document.querySelector(".intro-zoom")?.getAnimations()[0];
    const finish = () => {
      root.dataset.intro = "seen";
      setStarted(true);
    };
    const played = Number(zoom?.currentTime ?? 0);
    const wait = root.dataset.intro === "seen" ? 0 : Math.max(0, OPENS_AT + 500 - played);
    const start = setTimeout(() => setStarted(true), wait);
    const end = setTimeout(finish, wait && wait + 800);
    try {
      sessionStorage.setItem("intro", "1");
    } catch {}
    // Any click, key or scroll skips it.
    const skips = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
    const listeners = new AbortController();
    for (const type of skips) window.addEventListener(type, finish, { once: true, passive: true, signal: listeners.signal });
    return () => {
      clearTimeout(start);
      clearTimeout(end);
      listeners.abort();
    };
  }, []);
  return started;
}

/** Gives the mouse wheel some glide. Touch scrolling stays native, and Lenis itself respects reduced motion. */
function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, autoToggle: true, stopInertiaOnNavigate: true });
    return () => lenis.destroy();
  }, []);
}

export function useMedia(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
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

/** Uncovers a photo from the bottom up while it settles back from a close-up. */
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
        className="h-full overflow-hidden motion-reduce:[clip-path:none]!"
        variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)" }, shown: { clipPath: "inset(0% 0% 0% 0%)" } }}
        transition={{ duration: 1.3, ease, delay }}
      >
        <motion.div
          className="h-full"
          variants={{ hidden: { scale: 1.3 }, shown: { scale: 1 } }}
          transition={{ duration: 1.7, ease, delay }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/** Text that inks in word by word as it scrolls up the screen. Wrap words in *asterisks* for italics. */
export function WordReveal({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "end 50%"] });
  const words = text.split(" ");
  return (
    <span ref={ref}>
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {word}
        </Word>
      ))}
    </span>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: number[] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const italic = children.startsWith("*");
  return (
    <>
      <motion.span data-reveal style={{ opacity }} className={`motion-reduce:opacity-100! ${italic ? "italic" : ""}`}>
        {children.replaceAll("*", "")}
      </motion.span>{" "}
    </>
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
  const started = useStarted();
  return lines.map((line, i) => (
    <span key={i} className="-mx-3 -mb-[0.2em] block overflow-hidden px-3 pb-[0.2em]">
      <motion.span
        data-reveal
        className="block"
        initial={{ y: "115%" }}
        animate={started ? { y: 0 } : undefined}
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
  const started = useStarted();
  return (
    <motion.div
      data-reveal
      className={className}
      style={{ rotate }}
      initial={{ opacity: 0, y: 24, rotate: rotate * 2.2 }}
      animate={started ? { opacity: 1, y: 0, rotate } : undefined}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Gold rule that draws itself from the left. */
export function DrawnLine({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      data-reveal
      className="h-px origin-left bg-white"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease, delay }}
    />
  );
}

/** Turns its content slowly as the page scrolls. */
export function ScrollTurn({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-60, 120]);
  return (
    <div ref={ref} aria-hidden="true" className={className}>
      <motion.div style={{ rotate }} className="size-full motion-reduce:transform-none!">
        {children}
      </motion.div>
    </div>
  );
}

/** Deals a card out of a stack on page load. `from` is how many cards to the right the stack is. */
export function FanOut({ children, from }: { children: ReactNode; from: number }) {
  const started = useStarted();
  return (
    <motion.div
      data-reveal
      style={{ zIndex: from === 0 ? 1 : 0 }}
      className="relative"
      initial={{ x: `${from * 104}%`, rotate: from * 14, scale: 0.9 }}
      animate={started ? { x: 0, rotate: 0, scale: 1 } : undefined}
      transition={{ duration: 1.3, ease, delay: 0.55 }}
    >
      {children}
    </motion.div>
  );
}

/** Shows its content in black and white, then lets the colour in as it reaches the middle of the screen. */
export function Bloom({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ filter: "grayscale(1)" }}
      whileInView={{ filter: "grayscale(0)" }}
      viewport={{ once: true, margin: "0px 0px -42% 0px" }}
      transition={{ duration: 1.6, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

/** Rises by `distance` px while it crosses the screen, so neighbours with different distances drift apart. */
export function Drift({ children, distance, className }: { children: ReactNode; distance: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="motion-reduce:transform-none!">
        {children}
      </motion.div>
    </div>
  );
}
