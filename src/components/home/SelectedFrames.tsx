"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Link from "next/link";
import { useRef, useState, type RefObject } from "react";
import { Reveal, useMedia } from "@/components/ui/Motion";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import type { Photo } from "@/types/gallery";

/** Where each print lands on a large screen, its tilt, and where it flies in from (vw, px). */
const spots = [
  { place: "lg:left-[4%] lg:top-[4%] lg:w-[27%]", tilt: -7, from: [-45, 200] },
  { place: "lg:left-[37%] lg:top-0 lg:w-[25%]", tilt: 3, from: [0, 520] },
  { place: "lg:right-[4%] lg:top-[6%] lg:w-[27%]", tilt: 8, from: [45, 200] },
  { place: "lg:left-[14%] lg:top-[50%] lg:w-[30%]", tilt: 5, from: [-50, 420] },
  { place: "lg:left-[45%] lg:top-[47%] lg:w-[21%]", tilt: -5, from: [8, 640] },
  { place: "lg:right-[7%] lg:top-[53%] lg:w-[27%]", tilt: -3, from: [50, 420] },
];

/** Prints thrown onto a table. With a mouse they can be dragged around. */
export function SelectedFrames({ photos }: { photos: Photo[] }) {
  const table = useRef<HTMLUListElement>(null);
  const [order, setOrder] = useState<number[]>([]);
  const { scrollYProgress } = useScroll({ target: table, offset: ["start end", "start 15%"] });
  const mouse = useMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
  return (
    <section className="overflow-clip bg-paper text-ink">
      <div className="shell py-24 lg:py-32">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(2.75rem,6vw,6rem)] leading-none">
            Selected <em>frames</em>
          </h2>
          <Link href="/photography" className="link-line hover:text-ash">
            See all work
          </Link>
        </Reveal>
        <ul ref={table} className="relative mt-14 grid grid-cols-2 gap-x-3 gap-y-6 lg:mt-16 lg:block lg:h-[clamp(720px,62vw,960px)]">
          {photos.slice(0, spots.length).map((photo, i) => (
            <Print
              key={photo.src ?? i}
              photo={photo}
              spot={spots[i]}
              progress={scrollYProgress}
              table={table}
              draggable={mouse}
              layer={order.indexOf(i) + 1}
              onPick={() => setOrder((old) => [...old.filter((n) => n !== i), i])}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

function Print({
  photo,
  spot: { place, tilt, from },
  progress,
  table,
  draggable,
  layer,
  onPick,
}: {
  photo: Photo;
  spot: (typeof spots)[number];
  progress: MotionValue<number>;
  table: RefObject<HTMLUListElement | null>;
  draggable: boolean;
  layer: number;
  onPick: () => void;
}) {
  const x = useTransform(progress, [0, 1], [`${from[0]}vw`, "0vw"]);
  const y = useTransform(progress, [0, 1], [from[1], 0]);
  const rotate = useTransform(progress, [0, 1], [tilt * 5, tilt]);
  const wide = photo.width > photo.height;
  return (
    <motion.li style={{ x, y, rotate, zIndex: layer }} className={`motion-reduce:transform-none! lg:absolute ${place}`}>
      <motion.figure
        drag={draggable}
        dragConstraints={table}
        dragElastic={0.15}
        onPointerDown={onPick}
        whileHover={{ scale: 1.03 }}
        whileDrag={{ scale: 1.06, rotate: 2 }}
        transition={{ duration: 0.3 }}
        data-cursor={draggable ? "Drag" : undefined}
        className={`bg-white p-2 shadow-card sm:p-3 ${draggable ? "cursor-grab active:cursor-grabbing" : ""}`}
      >
        <PhotoFrame
          photo={photo}
          sizes="(min-width: 1024px) 30vw, 50vw"
          imageClassName="pointer-events-none"
          className={`bg-tint ${wide ? "aspect-[4/3]" : "aspect-[4/5]"}`}
        />
        <figcaption className="px-1 pt-3 pb-2 font-display text-sm leading-snug italic lg:text-lg">{photo.alt}</figcaption>
      </motion.figure>
    </motion.li>
  );
}
