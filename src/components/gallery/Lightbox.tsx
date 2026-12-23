"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { ease } from "@/components/ui/Motion";
import type { Photo } from "@/types/gallery";

export function Lightbox({
  photos,
  index,
  onChange,
  onClose,
}: {
  photos: Photo[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const [direction, setDirection] = useState(0);
  const photo = photos[index];
  const many = photos.length > 1;

  function go(step: 1 | -1) {
    if (!many) return;
    setDirection(step);
    onChange((index + step + photos.length) % photos.length);
  }

  const arrow =
    "absolute z-10 grid size-12 place-items-center transition-colors hover:text-gold-pale max-sm:bottom-2 sm:top-1/2 sm:-translate-y-1/2";

  return (
    <Modal
      label="Photo viewer"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(1);
        if (event.key === "ArrowLeft") go(-1);
      }}
    >
      <motion.figure
        key={index}
        initial={{ opacity: 0, x: direction * 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, ease }}
        drag={many ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.3}
        onDragEnd={(_, { offset }) => {
          if (Math.abs(offset.x) > 70) go(offset.x < 0 ? 1 : -1);
        }}
        className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-3 pt-16 pb-16 sm:px-24 sm:pt-14 sm:pb-8"
      >
        {photo.src ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="100vw"
            loading="eager"
            draggable={false}
            style={{ width: `min(100%, ${photo.width}px, calc((100dvh - 10rem) * ${photo.width / photo.height}))` }}
            className="h-auto"
          />
        ) : (
          <div
            data-keep-open
            style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
            className="grid h-[min(70dvh,60vw)] max-w-full place-items-center bg-stone text-sm"
          >
            {photo.alt}
          </div>
        )}
        <figcaption className="shrink-0 text-center text-sm text-muted-dark">{photo.alt}</figcaption>
      </motion.figure>
      <p className="absolute top-6 left-5 text-sm text-muted-dark tabular-nums sm:top-8 sm:left-8" aria-live="polite">
        <span className="sr-only">Photo </span>
        {index + 1} / {photos.length}
      </p>
      {many && (
        <>
          <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={`${arrow} left-3 sm:left-5`}>
            <ChevronLeft className="size-8" strokeWidth={1.3} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next photo" className={`${arrow} right-3 sm:right-5`}>
            <ChevronRight className="size-8" strokeWidth={1.3} aria-hidden="true" />
          </button>
        </>
      )}
    </Modal>
  );
}
