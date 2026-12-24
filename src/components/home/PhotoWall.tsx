"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { Lightbox } from "@/components/gallery/Lightbox";
import { Star } from "@/components/ui/Logo";
import type { Photo } from "@/types/gallery";

const COLUMNS = 5;

/** How far each column starts below its resting place, in px. */
const starts = [220, 90, 300, 40, 180];

/** Edge-to-edge wall of photos around a white title tile. Columns slide into line as it scrolls up. */
export function PhotoWall({ photos }: { photos: Photo[] }) {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });

  // The title sits in the middle of the wall, so photos after it move along by one.
  const middle = COLUMNS + Math.floor(COLUMNS / 2);
  return (
    <section ref={ref} className="overflow-clip bg-night py-1">
      <div className="ml-[-45vw] grid w-[190vw] grid-cols-5 gap-1 sm:ml-[-20vw] sm:w-[140vw] lg:ml-0 lg:w-full">
        {starts.map((start, column) => (
          <Column key={column} start={start} progress={scrollYProgress}>
            {[0, 1, 2].map((row) => {
              const cell = row * COLUMNS + column;
              if (cell === middle) return <Title key={cell} />;
              const index = cell > middle ? cell - 1 : cell;
              const photo = photos[index];
              return (
                <button
                  key={cell}
                  type="button"
                  onClick={() => setOpen(index)}
                  aria-label={`Open ${photo.alt}`}
                  data-cursor="View"
                  className="group relative block aspect-square w-full overflow-hidden bg-tint -outline-offset-4"
                >
                  <Image
                    src={photo.src!}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 20vw, 38vw"
                    className={`object-cover transition duration-700 ease-out group-hover:scale-106 ${index % 2 ? "grayscale group-hover:grayscale-0" : ""}`}
                  />
                </button>
              );
            })}
          </Column>
        ))}
      </div>
      {open !== null && <Lightbox photos={photos} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}

function Column({ start, progress, children }: { start: number; progress: MotionValue<number>; children: ReactNode }) {
  const y = useTransform(progress, [0, 1], [start, 0]);
  return (
    <motion.div style={{ y }} className="grid content-start gap-1 motion-reduce:transform-none!">
      {children}
    </motion.div>
  );
}

function Title() {
  return (
    <div className="grid aspect-square place-content-center justify-items-center bg-white px-2 text-center text-ink">
      <Star className="size-4 lg:size-6" />
      <h2 className="mt-3 text-[clamp(1.5rem,3.1vw,3.25rem)] leading-none italic">Frames we love</h2>
      <p className="mt-3 text-xs text-ash lg:text-base">from celebrations we were part of</p>
    </div>
  );
}
