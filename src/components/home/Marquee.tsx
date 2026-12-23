"use client";

import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, wrap } from "framer-motion";
import { Star } from "@/components/ui/Logo";

const items = ["Weddings", "Pre-wedding", "Baby Showers", "Maternity", "Cinematic Films", "Candid Portraits"];

/** Runs by itself, and speeds up, turns and leans with the scroll. */
export function Marquee() {
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const speed = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const skewX = useTransform(speed, [-3000, 3000], [10, -10]);
  const offset = useMotionValue(0);
  const x = useTransform(offset, (value) => `${wrap(-50, 0, value)}%`);
  useAnimationFrame((_, delta) => {
    if (still) return;
    const boost = speed.get() / 260;
    offset.set(offset.get() - (delta / 1000) * (1.4 + boost));
  });
  return (
    <div className="overflow-hidden bg-ink py-6 text-gold-pale lg:py-8">
      <motion.div style={{ x, skewX }} className="flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
            {items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-5 pr-14 font-display text-3xl whitespace-nowrap italic lg:text-5xl"
              >
                {item} <Star className="size-6 lg:size-8" />
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
}
