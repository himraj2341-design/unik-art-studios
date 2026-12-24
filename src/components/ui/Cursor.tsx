"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

const spring = { stiffness: 350, damping: 32, mass: 0.6 };

/** Gold label that follows the mouse over anything with data-cursor="Label". The normal cursor stays visible. */
export function Cursor() {
  const [label, setLabel] = useState("");
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, spring);
  const springY = useSpring(y, spring);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x.set(event.clientX);
      y.set(event.clientY);
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-cursor]") : null;
      setLabel(target?.dataset.cursor ?? "");
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <motion.div aria-hidden="true" style={{ x: springX, y: springY }} className="pointer-events-none fixed top-0 left-0 z-45 motion-reduce:hidden">
      <AnimatePresence>
        {label && (
          <motion.span
            key={label}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute top-3 left-3 grid size-18 place-items-center rounded-full bg-white text-[0.8125rem] font-medium text-ink"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
