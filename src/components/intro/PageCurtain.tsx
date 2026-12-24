"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { LogoMark } from "@/components/ui/Logo";

let visited = false;

/** Dark panel that lifts off each new page. The first page has the intro instead. */
export function PageCurtain() {
  const [show, setShow] = useState(() => visited);
  useEffect(() => {
    visited = true;
  }, []);
  if (!show) return null;
  return (
    <motion.div
      aria-hidden="true"
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.25 }}
      onAnimationComplete={() => setShow(false)}
      className="pointer-events-none fixed inset-0 z-50 grid place-items-center bg-night text-silver motion-reduce:hidden"
    >
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.35 }}>
        <LogoMark className="size-20" />
      </motion.div>
    </motion.div>
  );
}
