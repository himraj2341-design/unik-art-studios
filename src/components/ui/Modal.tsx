"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

const FADE = 0.25;

/**
 * Full-screen viewer built on <dialog>, so the browser keeps focus inside it.
 * It fades itself out first, then calls onClose so the parent can remove it.
 */
export function Modal({
  label,
  onClose,
  onKeyDown,
  children,
}: {
  label: string;
  onClose: () => void;
  onKeyDown?: (event: KeyboardEvent) => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  function close() {
    if (closing) return;
    setClosing(true);
    setTimeout(onClose, FADE * 1000);
  }

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    dialog?.showModal();
    root.style.overflow = "hidden";
    return () => {
      dialog?.close();
      root.style.overflow = "";
      opener?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <motion.dialog
      ref={ref}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          close();
        } else onKeyDown?.(event);
      }}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("button, img, video, figcaption, [data-keep-open]")) return;
        close();
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: closing ? 0 : 1 }}
      transition={{ duration: FADE }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-night text-ivory"
    >
      {children}
      <button
        type="button"
        onClick={close}
        aria-label="Close"
        className="absolute top-3 right-3 z-10 grid size-12 place-items-center transition-colors hover:text-gold-pale sm:top-5 sm:right-5"
      >
        <X className="size-7" strokeWidth={1.4} aria-hidden="true" />
      </button>
    </motion.dialog>
  );
}
