"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ease } from "@/components/ui/Motion";
import type { CategorySlug, GalleryPhoto } from "@/types/gallery";
import { GalleryFilters } from "./GalleryFilters";
import { GalleryGrid } from "./GalleryGrid";
import { Lightbox } from "./Lightbox";

export function Gallery({ photos }: { photos: GalleryPhoto[] }) {
  const [filter, setFilter] = useState<CategorySlug | "all">("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const shown = filter === "all" ? photos : photos.filter((photo) => photo.category === filter);

  const available = new Set(photos.map((photo) => photo.category));

  return (
    <section id="gallery" className="shell scroll-mt-20 pt-20 pb-24 lg:pt-28 lg:pb-32">
      <div className="flex flex-col justify-between gap-8 xl:flex-row xl:items-center">
        <h2 className="heading">
          Browse by <em>occasion</em>
        </h2>
        <GalleryFilters available={available} value={filter} onChange={setFilter} />
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={filter}
          className="mt-12 min-h-[50vh]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease }}
        >
          <GalleryGrid photos={shown} onOpen={setOpenIndex} />
        </motion.div>
      </AnimatePresence>
      {openIndex !== null && (
        <Lightbox photos={shown} index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
      )}
    </section>
  );
}
