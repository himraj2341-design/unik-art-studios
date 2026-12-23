"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { ease } from "@/components/ui/Motion";
import type { Film } from "@/types/gallery";

/** Play button that opens the film in a full-screen viewer. The video loads only once it is pressed. */
export function PlayFilm({ film, gold = false, large = false }: { film: Film; gold?: boolean; large?: boolean }) {
  const [pressed, setPressed] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setPressed(true)}
        aria-label={`Play ${film.title}`}
        className={`grid place-items-center rounded-full border-2 bg-ink/80 transition duration-300 after:absolute after:inset-0 hover:bg-gold hover:text-ink ${gold ? "border-gold-pale" : "border-ivory"} ${large ? "size-20 sm:size-24" : "size-16 sm:size-[76px]"}`}
      >
        <Play fill="currentColor" className="ml-1 size-5" aria-hidden="true" />
      </button>
      <p role="status" className="text-sm empty:hidden not-empty:mt-4">
        {pressed && !film.video && "This film is coming soon."}
      </p>
      {pressed && film.video && (
        <Modal label={film.title} onClose={() => setPressed(false)}>
          <motion.div
            initial={{ scale: 0.94 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.45, ease }}
            className="grid h-full place-items-center px-3 py-16 sm:px-16"
          >
            <video
              src={film.video}
              poster={film.poster ?? undefined}
              aria-label={film.title}
              controls
              autoPlay
              playsInline
              className="max-h-full max-w-full"
            />
          </motion.div>
        </Modal>
      )}
    </>
  );
}
